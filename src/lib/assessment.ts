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
  { id: "pin", text: "Has anyone else ever known your mobile money PIN?", risky: "yes", weight: 15, tip: "Change your mobile money PIN now and never share it — not even with family or \"customer care\"." },
  { id: "reuse", text: "Do you use the same password on many accounts?", risky: "yes", weight: 15, tip: "Use a different password for each important account (email, Facebook, WhatsApp backup)." },
  { id: "2fa", text: "Have you turned on WhatsApp two-step verification?", risky: "no", weight: 15, tip: "Turn on WhatsApp two-step verification: Settings → Account → Two-step verification." },
  { id: "links", text: "Do you open links in messages from people you don't know?", risky: "yes", weight: 15, tip: "Don't open links from unknown senders. Check with SecureHer first." },
  { id: "public", text: "Can strangers see your phone number or where you live on Facebook, TikTok or Instagram?", risky: "yes", weight: 10, tip: "Hide your phone number and home area on your public profiles." },
  { id: "lock", text: "Is your phone locked with a PIN, pattern or fingerprint?", risky: "no", weight: 10, tip: "Lock your phone with a PIN, pattern or fingerprint." },
  { id: "updates", text: "Do you update your phone and apps when asked?", risky: "no", weight: 10, tip: "Accept phone and app updates — they fix security holes." },
  { id: "simreg", text: "Is your SIM card registered in your own name with your own National ID?", risky: "no", weight: 10, tip: "Make sure your SIM is registered in your own name, so only you can replace it." },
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
