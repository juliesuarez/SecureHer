"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import {
  QUESTIONS,
  computeScore,
  scoreBand,
  type Answers,
} from "@/lib/assessment";

// Feature 1 — Digital Safety Risk Check.
// Scores instantly in the browser. If the user is signed in, it also asks the
// AI (/api/assess) for personalised recommendations and saves the result —
// gracefully falling back to the deterministic tips if the AI is unavailable.
type Result = { score: number; recommendations: string[]; source: "ai" | "fallback" };

export default function AssessmentPage() {
  const [answers, setAnswers] = useState<Answers>({});
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);

  const answeredAll = QUESTIONS.every((q) => answers[q.id]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const local = computeScore(answers);

    // Try the AI route if signed in; fall back to the local deterministic score.
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const res = await fetch("/api/assess", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(answers),
        });
        if (res.ok) {
          const json = await res.json();
          setResult(json);
          setLoading(false);
          return;
        }
      }
    } catch {
      /* fall through to local */
    }

    setResult({
      score: local.score,
      recommendations: local.tips.length
        ? local.tips
        : ["Great work — keep using 2FA and unique passwords to stay safe."],
      source: "fallback",
    });
    setLoading(false);
  }

  if (result) {
    const band = scoreBand(result.score);
    return (
      <div className="max-w-xl space-y-4">
        <h1 className="text-2xl font-bold">Your digital safety score</h1>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
          <div className="text-5xl font-extrabold text-brand">{result.score}</div>
          <div className="mt-1 text-sm font-semibold uppercase tracking-wide text-slate-500">
            {band}
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold">Recommended next steps</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
            {result.recommendations.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-400">
            {result.source === "ai"
              ? "Personalised by AI · saved to your history"
              : "Standard recommendations · sign in for AI-personalised advice"}
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/checklist"
            className="rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-dark"
          >
            Open the safety checklist
          </Link>
          <button
            onClick={() => {
              setResult(null);
              setAnswers({});
            }}
            className="rounded-lg border border-slate-300 px-4 py-2 font-semibold"
          >
            Retake
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold">Digital safety risk check</h1>
      <p className="mt-1 text-slate-600">
        Answer a few quick questions to get your safety score and personalised
        next steps. Sign in to get AI-tailored advice saved to your history.
      </p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {QUESTIONS.map((q) => (
          <fieldset
            key={q.id}
            className="rounded-xl border border-slate-200 bg-white p-4"
          >
            <legend className="text-sm font-medium">{q.text}</legend>
            <div className="mt-2 flex gap-4 text-sm">
              {(["yes", "no"] as const).map((opt) => (
                <label key={opt} className="flex items-center gap-2 capitalize">
                  <input
                    type="radio"
                    name={q.id}
                    checked={answers[q.id] === opt}
                    onChange={() => setAnswers((a) => ({ ...a, [q.id]: opt }))}
                    className="accent-brand"
                  />
                  {opt}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <button
          type="submit"
          disabled={!answeredAll || loading}
          className="rounded-lg bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark disabled:opacity-50"
        >
          {loading ? "Scoring…" : "See my score"}
        </button>
      </form>
    </div>
  );
}
