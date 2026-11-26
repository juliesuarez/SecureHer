import { NextResponse } from "next/server";
import { z } from "zod";
import { CATEGORIES } from "@/lib/scam/check";
import { saveScamReport, scamReportsThisWeek } from "@/lib/scam/reports";
import { rateLimit } from "@/lib/rate-limit";
import { clientKey } from "@/lib/client-key";

// GET  /api/scam-reports → { count } scams reported in the last 7 days
// POST /api/scam-reports { category } → anonymous report (type of scam only)

export async function GET() {
  return NextResponse.json({ count: await scamReportsThisWeek() });
}

const inputSchema = z.object({
  category: z.enum(CATEGORIES).refine((c) => c !== "none"),
});

export async function POST(request: Request) {
  const limit = rateLimit(`scam-report:${clientKey(request)}`, 5);
  if (!limit.ok) {
    return NextResponse.json({ error: "Please wait a minute." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = inputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid scam type." }, { status: 422 });
  }

  const saved = await saveScamReport(parsed.data.category);
  // Even when the database is not set up we thank the user; the demo still works.
  return NextResponse.json({ ok: true, saved }, { status: saved ? 201 : 200 });
}
