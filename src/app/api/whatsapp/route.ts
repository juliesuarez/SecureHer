import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { checkMessage, type CheckInput } from "@/lib/scam/check";
import { getDict, isLang, type Lang } from "@/i18n/dictionaries";
import { rateLimit } from "@/lib/rate-limit";

// ─────────────────────────────────────────────────────────────────────────────
// WhatsApp bot (Meta WhatsApp Cloud API webhook).
// A user forwards a suspicious message (text or screenshot) to SecureHer's
// WhatsApp number and gets the verdict back in her language.
//
// Setup: see README → "WhatsApp bot". Needs these server-only env vars:
//   WHATSAPP_VERIFY_TOKEN     any secret string you choose (webhook setup)
//   WHATSAPP_APP_SECRET       Meta app secret (verifies every request)
//   WHATSAPP_ACCESS_TOKEN     token for sending replies
//   WHATSAPP_PHONE_NUMBER_ID  the bot's phone number id
//   WHATSAPP_DEFAULT_LANG     en | lg | nyn | sw (optional, default en)
//
// Privacy: messages are checked and forgotten. We keep only each sender's
// chosen language, in memory, and it is lost when the server restarts.
// ─────────────────────────────────────────────────────────────────────────────

const GRAPH = `https://graph.facebook.com/${process.env.WHATSAPP_GRAPH_VERSION || "v23.0"}`;

const LANG_WORDS: Record<string, Lang> = {
  english: "en", en: "en",
  luganda: "lg", lg: "lg", oluganda: "lg",
  runyankole: "nyn", runyankore: "nyn", nyn: "nyn", orunyankore: "nyn",
  swahili: "sw", kiswahili: "sw", sw: "sw",
};
const GREETINGS = ["hi", "hello", "hey", "help", "start", "oli otya", "agandi", "habari", "jambo"];

const langBySender = new Map<string, Lang>();
const seenMessageIds = new Set<string>(); // Meta may retry; answer each message once

function defaultLang(): Lang {
  const v = process.env.WHATSAPP_DEFAULT_LANG;
  return isLang(v) ? v : "en";
}

// ── Webhook verification (Meta calls this once when you set up the webhook) ─
export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = process.env.WHATSAPP_VERIFY_TOKEN;
  if (
    token &&
    url.searchParams.get("hub.mode") === "subscribe" &&
    url.searchParams.get("hub.verify_token") === token
  ) {
    return new Response(url.searchParams.get("hub.challenge") ?? "", { status: 200 });
  }
  return new Response("Forbidden", { status: 403 });
}

// Every POST must be signed by Meta with our app secret.
function validSignature(raw: string, header: string | null): boolean {
  const secret = process.env.WHATSAPP_APP_SECRET;
  if (!secret || !header?.startsWith("sha256=")) return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(raw).digest("hex"));
  const given = Buffer.from(header.slice(7));
  return expected.length === given.length && timingSafeEqual(expected, given);
}

type WaMessage = {
  id: string;
  from: string;
  type: string;
  text?: { body: string };
  image?: { id: string; mime_type?: string; caption?: string };
};

export async function POST(request: Request) {
  if (!process.env.WHATSAPP_APP_SECRET || !process.env.WHATSAPP_ACCESS_TOKEN) {
    return NextResponse.json({ error: "WhatsApp bot not configured." }, { status: 503 });
  }

  const raw = await request.text();
  if (!validSignature(raw, request.headers.get("x-hub-signature-256"))) {
    return new Response("Invalid signature", { status: 401 });
  }

  let payload: { entry?: { changes?: { value?: { messages?: WaMessage[] } }[] }[] };
  try {
    payload = JSON.parse(raw);
  } catch {
    return new Response("Bad JSON", { status: 400 });
  }

  const messages = payload.entry?.flatMap((e) => e.changes?.flatMap((c) => c.value?.messages ?? []) ?? []) ?? [];
  for (const msg of messages) {
    if (seenMessageIds.has(msg.id)) continue;
    seenMessageIds.add(msg.id);
    if (seenMessageIds.size > 5000) seenMessageIds.clear();
    try {
      await handleMessage(msg);
    } catch (err) {
      console.error("WhatsApp message failed:", (err as Error).message);
    }
  }

  // Always 200 for valid requests, or Meta keeps retrying.
  return NextResponse.json({ ok: true });
}

async function handleMessage(msg: WaMessage) {
  const from = msg.from;
  const lang = langBySender.get(from) ?? defaultLang();
  const t = getDict(lang);

  if (!rateLimit(`wa:${from}`, 10).ok) {
    await sendText(from, t.wa.slowDown);
    return;
  }

  const body = (msg.text?.body ?? msg.image?.caption ?? "").trim();
  const lower = body.toLowerCase();

  // Change language: the user sends "Luganda", "Swahili", ...
  if (LANG_WORDS[lower]) {
    const next = LANG_WORDS[lower];
    langBySender.set(from, next);
    await sendText(from, getDict(next).wa.langSet);
    return;
  }

  if (msg.type === "text" && GREETINGS.includes(lower)) {
    await sendText(from, t.wa.welcome);
    return;
  }

  const input: CheckInput = { lang, text: body || undefined };
  if (msg.type === "image" && msg.image?.id) {
    const image = await downloadImage(msg.image.id);
    if (image) input.image = image;
  }
  if (!input.text && !input.image) {
    await sendText(from, t.wa.welcome);
    return;
  }

  const result = await checkMessage(input);
  const icon = { scam: "🔴", careful: "🟠", ok: "🟢" }[result.verdict];
  const reply = [
    `${icon} *${t.verdict[result.verdict].toUpperCase()}*`,
    "",
    result.reason,
    "",
    `*${t.checker.doNow}:*`,
    ...result.steps.map((s, i) => `${i + 1}. ${s}`),
    "",
    t.wa.footer,
  ].join("\n");
  await sendText(from, reply);
}

async function downloadImage(mediaId: string): Promise<CheckInput["image"] | null> {
  const auth = { Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}` };
  const meta = await fetch(`${GRAPH}/${mediaId}`, { headers: auth });
  if (!meta.ok) return null;
  const { url, mime_type } = (await meta.json()) as { url?: string; mime_type?: string };
  if (!url || !mime_type || !["image/jpeg", "image/png", "image/webp"].includes(mime_type)) return null;

  const file = await fetch(url, { headers: auth });
  if (!file.ok) return null;
  const bytes = Buffer.from(await file.arrayBuffer());
  if (bytes.length > 5_000_000) return null;
  return { mimeType: mime_type, data: bytes.toString("base64") };
}

async function sendText(to: string, body: string) {
  const res = await fetch(`${GRAPH}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ messaging_product: "whatsapp", to, type: "text", text: { body } }),
  });
  if (!res.ok) console.error("WhatsApp send failed:", res.status);
}
