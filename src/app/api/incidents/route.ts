import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { incidentInputSchema } from "@/lib/validation";
import { classifyIncident } from "@/lib/ai/classify";
import { rateLimit } from "@/lib/rate-limit";
import { isSupabaseConfigured } from "@/lib/supabase/config";

// POST /api/incidents
// Auth required. Validates input → classifies (AI + fallback) → inserts the
// incident AS the signed-in user (RLS enforced). The Gemini key lives only
// here on the server; it is never exposed to the browser.
export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Service not configured yet." },
      { status: 503 }
    );
  }
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  // Rate limit AI calls per user (5/min).
  const limit = rateLimit(`incident:${user.id}`);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Too many reports in a short time. Please wait a minute." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = incidentInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 422 }
    );
  }

  const { type, description } = parsed.data;
  const { severity, firstResponse } = await classifyIncident(type, description);

  const { data, error } = await supabase
    .from("incidents")
    .insert({
      user_id: user.id,
      type,
      description,
      severity,
      ai_first_response: firstResponse,
      classified_by: firstResponse.source,
    })
    .select()
    .single();

  if (error) {
    console.error("Insert incident failed:", error.message);
    return NextResponse.json(
      { error: "Could not save your report. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({ incident: data }, { status: 201 });
}
