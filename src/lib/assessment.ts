// Shared risk-assessment definitions used by BOTH the client page and the
// server /api/assess route, so the score is computed identically in both places.

export type Answer = "yes" | "no";

export type Question = {
  id: string;
  text: string;
  risky: Answer; // the answer that indicates risk
  weight: number;
  tip: string; // deterministic recommendation when this answer is risky
};

export const QUESTIONS: Question[] = [
  { id: "reuse", text: "Do you reuse the same password on multiple accounts?", risky: "yes", weight: 20, tip: "Use a password manager and a unique password per account." },
  { id: "2fa", text: "Have you turned on 2-factor authentication on your main email?", risky: "no", weight: 20, tip: "Turn on 2-factor authentication for email and banking." },
  { id: "public", text: "Is your phone number or address visible on your public social profiles?", risky: "yes", weight: 15, tip: "Hide your phone number and address on public profiles." },
  { id: "links", text: "Do you usually click links in messages from unknown senders?", risky: "yes", weight: 15, tip: "Don't click links from unknown senders; go to sites directly." },
  { id: "updates", text: "Do you keep your phone and apps updated?", risky: "no", weight: 10, tip: "Enable automatic updates for your phone and apps." },
  { id: "lock", text: "Is your phone protected with a PIN, pattern, or biometrics?", risky: "no", weight: 10, tip: "Lock your device with a PIN, pattern, or biometrics." },
  { id: "backup", text: "Do you have recovery options (backup email/phone) set on key accounts?", risky: "no", weight: 10, tip: "Set backup email/phone recovery on important accounts." },
];

export type Answers = Record<string, Answer>;

// Deterministic score (0–100) + the tips for whatever the user got wrong.
export function computeScore(answers: Answers): {
  score: number;
  tips: string[];
} {
  let risk = 0;
  const tips: string[] = [];
  for (const q of QUESTIONS) {
    if (answers[q.id] === q.risky) {
      risk += q.weight;
      tips.push(q.tip);
    }
  }
  return { score: Math.max(0, 100 - risk), tips };
}

export function scoreBand(score: number): string {
  return score >= 80 ? "Strong" : score >= 55 ? "Moderate" : "Needs attention";
}
