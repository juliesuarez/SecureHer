import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { computeScore, QUESTIONS, type Answers } from "@/lib/assessment";
import { generateRecommendations } from "@/lib/ai/assess";
import { rateLimit } from "@/lib/rate-limit";
import { isSupabaseConfigured } from "@/lib/supabase/config";

// Answers must be a yes/no for each known question id — never trust the client.
const answersSchema = z.object(
  Object.fromEntries(QUESTIONS.map((q) => [q.id, z.enum(["yes", "no"])]))
);

// POST /api/assess — auth required. Scores server-side, gets AI (or fallback)
// recommendations, saves the assessment (RLS), and returns the result.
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

  const limit = rateLimit(`assess:${user.id}`);
  if (!limit.ok) {
    return NextResponse.json(
      { error: "Please wait a moment before trying again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = answersSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please answer all questions." },
      { status: 422 }
    );
  }

  const answers = parsed.data as Answers;
  const { score, tips } = computeScore(answers);
  const { recommendations, source } = await generateRecommendations(
    answers,
    score,
    tips
  );

  const { error } = await supabase.from("assessments").insert({
    user_id: user.id,
    answers,
    score,
    recommendations,
  });
  if (error) console.error("Insert assessment failed:", error.message);

  return NextResponse.json({ score, recommendations, source });
}
