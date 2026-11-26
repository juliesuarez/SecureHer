import Link from "next/link";
import { getServerDict } from "@/i18n/server";
import { ScamChecker } from "@/components/ScamChecker";
import { scamReportsThisWeek } from "@/lib/scam/reports";
import { Icon, type IconName } from "@/components/Icon";

export const dynamic = "force-dynamic";

export default async function Home() {
  const t = getServerDict();
  const count = await scamReportsThisWeek();

  const cards: { href: string; icon: IconName; text: readonly string[] }[] = [
    { href: "/learn", icon: "book", text: t.cards.learn },
    { href: "/checklist", icon: "checklist", text: t.cards.checklist },
    { href: "/assessment", icon: "chart", text: t.cards.assessment },
    { href: "/report", icon: "report", text: t.cards.report },
    { href: "/resources", icon: "help", text: t.cards.help },
  ];

  return (
    <div className="space-y-10">
      <section className="rounded-3xl bg-brand-light p-5 sm:p-8">
        <h1 className="text-3xl font-extrabold text-brand-dark sm:text-4xl">{t.home.title}</h1>
        <p className="mt-2 max-w-2xl text-lg text-slate-700">{t.home.body}</p>
        <div className="mt-5">
          <ScamChecker />
        </div>
      </section>

      {count !== null && count > 0 && (
        <p className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-lg">
          <Icon name="shieldAlert" className="h-6 w-6 shrink-0 text-red-600" />
          <strong className="text-2xl text-brand-dark">{count}</strong> {t.home.counter}
        </p>
      )}

      <section>
        <h2 className="text-xl font-bold">{t.home.moreTitle}</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand hover:shadow-sm"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-light text-brand">
                <Icon name={card.icon} className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-lg font-semibold text-slate-900">{card.text[0]}</span>
                <span className="mt-0.5 block text-base text-slate-600">{card.text[1]}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
