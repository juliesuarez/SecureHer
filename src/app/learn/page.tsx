// Feature 2 — Threat Knowledge Hub. Plain-language guides. Static content;
// the team can expand each guide into its own page later.
const guides = [
  { title: "Phishing & email scams", body: "Messages that trick you into clicking fake links or sharing codes. Check the sender, never share OTPs, and go to sites directly instead of via links." },
  { title: "Doxxing", body: "When someone exposes your private information (address, phone, workplace) online. Limit what you share publicly and report exposure to the platform." },
  { title: "Social engineering", body: "Manipulation to get you to reveal information or act quickly. Slow down, verify identities, and be suspicious of urgency and secrecy." },
  { title: "Account hijacking & takeover", body: "Someone gains access to your account. Use unique passwords + 2FA, and act fast to reset and sign out other sessions if it happens." },
  { title: "Online stalking", body: "Persistent unwanted monitoring or contact. Document everything, block and report, and tighten location and privacy settings." },
  { title: "Identity theft", body: "Using your identity to impersonate or defraud. Report impersonation, alert your bank, and monitor your accounts for unusual activity." },
];

export default function LearnPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold">Threat knowledge hub</h1>
      <p className="mt-1 text-slate-600">
        Know the threats so you can spot them early. Short, plain-language
        guides to the most common digital risks.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {guides.map((g) => (
          <article key={g.title} className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-brand-dark">{g.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{g.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
