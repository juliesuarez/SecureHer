// Feature 5 — Emergency Resource Directory. Static content, no backend needed.
// NOTE (team task): verify every link/number before Demo Day.
const groups = [
  {
    title: "Report cybercrime (Nigeria)",
    items: [
      { name: "Nigeria Police Force — National Cybercrime Centre (NPF-NCCC)", detail: "Report online fraud, harassment, and threats.", href: "https://www.npf.gov.ng/" },
      { name: "EFCC — Economic and Financial Crimes Commission", detail: "Financial scams and online fraud.", href: "https://www.efcc.gov.ng/" },
      { name: "NITDA — Computer Emergency Readiness Team (ngCERT)", detail: "Cyber incidents and data protection concerns.", href: "https://cert.gov.ng/" },
    ],
  },
  {
    title: "Report on social platforms",
    items: [
      { name: "Instagram — Report", detail: "Report harassment, impersonation, hacked accounts.", href: "https://help.instagram.com/" },
      { name: "Facebook / Meta — Report", detail: "Report abuse and compromised accounts.", href: "https://www.facebook.com/help/" },
      { name: "X (Twitter) — Report", detail: "Report abusive behaviour and impersonation.", href: "https://help.x.com/en/safety-and-security" },
      { name: "WhatsApp — Report", detail: "Report and block contacts; account recovery.", href: "https://faq.whatsapp.com/" },
    ],
  },
  {
    title: "Support & digital rights",
    items: [
      { name: "Paradigm Initiative", detail: "Digital rights and inclusion in Africa.", href: "https://paradigmhq.org/" },
      { name: "Stand to End Rape (STER) Initiative", detail: "Support for survivors of gender-based violence.", href: "https://standtoendrape.org/" },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold">Emergency resources</h1>
      <p className="mt-1 text-slate-600">
        Where to report and get help. If you are in immediate physical danger,
        contact local emergency services first.
      </p>
      <div className="mt-6 space-y-8">
        {groups.map((g) => (
          <section key={g.title}>
            <h2 className="text-lg font-semibold text-brand-dark">{g.title}</h2>
            <ul className="mt-3 space-y-3">
              {g.items.map((it) => (
                <li key={it.name} className="rounded-xl border border-slate-200 bg-white p-4">
                  <a href={it.href} target="_blank" rel="noopener noreferrer" className="font-medium text-brand hover:underline">
                    {it.name}
                  </a>
                  <p className="mt-0.5 text-sm text-slate-600">{it.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
