import Link from "next/link";
import { getServerDict } from "@/i18n/server";
import { SCAM_PATTERNS } from "@/lib/uganda";
import { Icon, type IconName } from "@/components/Icon";

// Threat knowledge hub: common scams in Uganda (from src/lib/uganda.ts) plus
// general online-safety guides. Guide text is English for now; the page
// titles follow the chosen language.
const guides: { icon: IconName; title: string; body: string }[] = [
  { icon: "fish", title: "Fake links (phishing)", body: "Messages that trick you into opening a fake page or sharing a code. Never share your PIN or codes, and open apps yourself instead of tapping links." },
  { icon: "mapPin", title: "Doxxing", body: "When someone shares your private details (where you live, your phone, your school or work) online. Share less in public and report it to the app." },
  { icon: "lock", title: "Hacked accounts", body: "Someone gets into your WhatsApp, Facebook or email. Turn on two-step verification, and if it happens, reset your password and log out other phones." },
  { icon: "eye", title: "Online stalking", body: "Someone keeps watching or contacting you. Keep screenshots, block and report, and turn off location sharing." },
];

export default function LearnPage() {
  const t = getServerDict();

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-extrabold">{t.cards.learn[0]}</h1>
      <p className="mt-2 text-lg text-slate-700">{t.cards.learn[1]}</p>

      <div className="mt-6 space-y-4">
        {SCAM_PATTERNS.map((p) => (
          <article key={p.id} id={p.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="flex items-center gap-2 text-xl font-bold text-brand-dark">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand">
                <Icon name={p.icon} className="h-6 w-6" />
              </span>
              {p.title}
            </h2>
            <p className="mt-2 text-base text-slate-700">{p.how}</p>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-amber-50 p-3">
                <p className="flex items-center gap-1.5 font-semibold text-amber-800"><Icon name="warning" className="h-5 w-5" /> Warning signs</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-base text-slate-800">
                  {p.signs.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
              <div className="rounded-xl bg-green-50 p-3">
                <p className="flex items-center gap-1.5 font-semibold text-green-800"><Icon name="check" className="h-5 w-5" /> What to do</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-base text-slate-800">
                  {p.doNow.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            </div>

            <details className="mt-3">
              <summary className="flex cursor-pointer items-center gap-1.5 text-base font-semibold text-brand"><Icon name="message" className="h-5 w-5" /> See an example message</summary>
              <blockquote className="mt-2 rounded-xl border-l-4 border-red-400 bg-slate-50 p-3 text-base italic text-slate-700">
                {p.example}
              </blockquote>
            </details>
          </article>
        ))}
      </div>

      <h2 className="mt-10 text-2xl font-bold">More online safety</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {guides.map((g) => (
          <article key={g.title} className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-brand-dark">
              <Icon name={g.icon} className="h-5 w-5" /> {g.title}
            </h3>
            <p className="mt-1 text-base text-slate-700">{g.body}</p>
          </article>
        ))}
      </div>

      <Link href="/" className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-brand px-5 py-3 text-lg font-bold text-white hover:bg-brand-dark">
        <Icon name="search" className="h-5 w-5" /> {t.nav.check}
      </Link>
    </div>
  );
}
