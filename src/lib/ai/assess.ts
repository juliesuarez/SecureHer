import { GoogleGenerativeAI } from "@google/generative-ai";
import { z } from "zod";
import { geminiModel } from "@/lib/ai/model";
import { QUESTIONS, type Answers } from "@/lib/assessment";
import { AI_CONTEXT } from "@/lib/uganda";

export interface AssessmentResult {
  recommendations: string[];
  source: "ai" | "fallback";
}

const aiSchema = z.object({
  recommendations: z.array(z.string().min(1).max(300)).min(1).max(6),
});

// Turn the yes/no answers into readable lines for the prompt.
function summariseAnswers(answers: Answers): string {
  return QUESTIONS.map((q) => `- ${q.text} → ${answers[q.id] ?? "no answer"}`).join(
    "\n"
  );
}

async function aiRecommendations(
  answers: Answers,
  score: number
): Promise<AssessmentResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY not set");

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: geminiModel(),
    generationConfig: { responseMimeType: "application/json", temperature: 0.3 },
  });

  const prompt = `You are a digital-safety coach for SecureHer, helping women in
Uganda improve their online safety. Based on this self-assessment (safety
score ${score}/100), give 3–5 personalised, encouraging, and specific next
steps, ordered by impact.

${AI_CONTEXT}

Answers:
${summariseAnswers(answers)}

Rules:
- Reply with ONLY JSON: {"recommendations": ["...", ...]}.
- Each item a short, actionable sentence. Warm, non-judgemental tone.
- Focus on what will most improve their safety first.`;

  const result = await model.generateContent(prompt);
  const parsed = aiSchema.parse(JSON.parse(result.response.text()));
  return { recommendations: parsed.recommendations, source: "ai" };
}

// Public entry point: try AI, fall back to the deterministic tips on any error.
export async function generateRecommendations(
  answers: Answers,
  score: number,
  fallbackTips: string[]
): Promise<AssessmentResult> {
  try {
    return await aiRecommendations(answers, score);
  } catch (err) {
    console.error("AI assess failed, using fallback:", (err as Error).message);
    const recommendations =
      fallbackTips.length > 0
        ? fallbackTips
        : ["Great work — keep your accounts protected with 2FA and unique passwords."];
    return { recommendations, source: "fallback" };
  }
}
