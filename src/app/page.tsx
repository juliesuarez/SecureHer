import Link from "next/link";

const features = [
  {
    href: "/assessment",
    title: "Digital Safety Risk Check",
    body: "Answer a few questions and get a personalised safety score with clear next steps.",
  },
  {
    href: "/report",
    title: "Report an Incident",
    body: "Experienced harassment, a scam, or a hacked account? Report it and get immediate guidance.",
  },
  {
    href: "/learn",
    title: "Threat Knowledge Hub",
    body: "Plain-language guides on phishing, doxxing, stalking, account takeover and more.",
  },
  {
    href: "/checklist",
    title: "Safety Checklist",
    body: "A step-by-step digital hygiene checklist: passwords, 2FA, privacy, safe browsing.",
  },
  {
    href: "/resources",
    title: "Emergency Resources",
    body: "Nigerian cybercrime reporting channels, platform report links, and support organisations.",
  },
];

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-brand-light p-8">
        <h1 className="text-3xl font-bold text-brand-dark sm:text-4xl">
          Your digital safety, in your hands.
        </h1>
        <p className="mt-3 max-w-2xl text-slate-700">
          SecureHer helps you assess your online risk, learn to protect
          yourself, and report cyber incidents to get immediate, plain-language
          guidance — built for Nigerian women, businesses, and communities.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/report"
            className="rounded-lg bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark"
          >
            Report an incident
          </Link>
          <Link
            href="/assessment"
            className="rounded-lg border border-brand px-5 py-2.5 font-semibold text-brand hover:bg-white"
          >
            Check my safety
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <Link
            key={f.href}
            href={f.href}
            className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-brand hover:shadow-sm"
          >
            <h2 className="font-semibold text-slate-900">{f.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{f.body}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
