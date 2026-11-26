import { NextResponse } from "next/server";
import { z } from "zod";
import { checkMessage } from "@/lib/scam/check";
import { rateLimit } from "@/lib/rate-limit";
import { LANG_CODES } from "@/i18n/dictionaries";
import { clientKey } from "@/lib/client-key";

// POST /api/check — "Is this a scam?". No login needed.
// Nothing is stored or logged: the message is checked and forgotten.
const MAX_IMAGE_BASE64 = 2_800_000; // ≈ 2 MB image; the page shrinks photos first

const inputSchema = z
  .object({
    text: z.string().trim().max(4000).optional(),
    image: z
      .object({
        mimeType: z.enum(["image/jpeg", "image/png", "image/webp"]),
        data: z.string().max(MAX_IMAGE_BASE64).regex(/^[A-Za-z0-9+/=]+$/),
      })
      .optional(),
    lang: z.enum(LANG_CODES).default("en"),
  })
  .refine((v) => (v.text && v.text.length > 0) || v.image, {
    message: "Paste a message or add a screenshot.",
  });

export async function POST(request: Request) {
  const limit = rateLimit(`check:${clientKey(request)}`, 10);
  if (!limit.ok) {
    return NextResponse.json({ error: "Please wait a minute and try again." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = inputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input." },
      { status: 422 }
    );
  }

  const result = await checkMessage(parsed.data);
  return NextResponse.json(result);
}
