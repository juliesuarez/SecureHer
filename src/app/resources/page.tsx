import { getServerDict } from "@/i18n/server";
import { CHANNEL_GROUPS, LAWS } from "@/lib/uganda";
import { Icon } from "@/components/Icon";

// "Get help" — where to report and get support in Uganda.
// All content lives in src/lib/uganda.ts. Items marked `verify` show a
// "needs checking" tag in development until a team member has checked them.
export default function ResourcesPage() {
  const t = getServerDict();
  const dev = process.env.NODE_ENV !== "production";

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-extrabold">{t.help.title}</h1>
      <p className="mt-2 text-lg text-slate-700">{t.help.intro}</p>

      <div className="mt-6 space-y-8">
        {CHANNEL_GROUPS.map((g) => (
          <section key={g.title}>
            <h2 className="flex items-center gap-2 text-xl font-bold text-brand-dark">
              <Icon name={g.icon} className="h-6 w-6" /> {g.title}
            </h2>
            <ul className="mt-3 space-y-3">
              {g.items.map((it) => (
                <li key={it.name} className="rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {it.href ? (
                      <a href={it.href} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-brand hover:underline">
                        {it.name}
                      </a>
                    ) : (
                      <span className="text-lg font-semibold">{it.name}</span>
                    )}
                    {dev && it.verify && (
                      <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800">needs checking</span>
                    )}
                  </div>
                  <p className="mt-1 text-base text-slate-700">{it.detail}</p>
                  {it.phone && (
                    <a
                      href={`tel:${it.phone}`}
                      className="mt-3 inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-base font-bold text-white hover:bg-red-700"
                    >
                      <Icon name="phone" className="h-5 w-5" /> {t.help.call} {it.phone}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section>
          <h2 className="flex items-center gap-2 text-xl font-bold text-brand-dark">
            <Icon name="scale" className="h-6 w-6" /> {t.help.laws}
          </h2>
          <ul className="mt-3 space-y-3">
            {LAWS.map((law) => (
              <li key={law.name} className="rounded-2xl border border-slate-200 bg-white p-4">
                <p className="text-lg font-semibold">{law.name}</p>
                <p className="mt-1 text-base text-slate-700">{law.plain}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
