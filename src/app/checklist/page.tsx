"use client";

import { useEffect, useState } from "react";

// Feature 3 — Digital Safety Checklist. Progress is saved in the browser
// (localStorage) so no account is needed to use it.
const SECTIONS: { title: string; items: string[] }[] = [
  {
    title: "Mobile money & SIM card",
    items: [
      "Never share my mobile money PIN — not even with family or \"customer care\"",
      "My SIM card is registered in my own name with my own National ID",
      "I check my real balance before believing any \"payment received\" SMS",
      "I never send back money someone says they sent \"by mistake\" — I tell them to call MTN or Airtel",
    ],
  },
  {
    title: "WhatsApp",
    items: [
      "Turn on two-step verification (Settings → Account → Two-step verification)",
      "Never share the 6-digit WhatsApp code with anyone",
      "Call a friend on a normal call before sending money they ask for on WhatsApp",
    ],
  },
  {
    title: "Passwords",
    items: [
      "Use a unique password for every important account",
      "Use a password manager to store them",
      "Make passwords at least 12 characters long",
    ],
  },
  {
    title: "Two-factor authentication (2FA)",
    items: [
      "Turn on 2FA for email, banking, and social media",
      "Prefer an authenticator app over SMS where possible",
      "Save backup codes somewhere safe",
    ],
  },
  {
    title: "Social media privacy",
    items: [
      "Review who can see your posts and profile",
      "Remove your phone number and address from public view",
      "Turn off location tagging on posts",
    ],
  },
  {
    title: "Device & browsing",
    items: [
      "Keep your phone and apps updated",
      "Lock your device with a PIN, pattern, or biometrics",
      "Avoid clicking links from unknown senders",
    ],
  },
];

const STORAGE_KEY = "secureher.checklist";

export default function ChecklistPage() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setChecked(JSON.parse(raw));
  }, []);

  function toggle(key: string) {
    setChecked((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }

  const all = SECTIONS.flatMap((s) => s.items);
  const done = all.filter((i) => checked[i]).length;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold">Digital safety checklist</h1>
      <p className="mt-1 text-slate-600">
        Work through these to lock down your accounts. Progress saves on this
        device — {done}/{all.length} done.
      </p>

      <div className="mt-6 space-y-6">
        {SECTIONS.map((s) => (
          <section key={s.title}>
            <h2 className="font-semibold text-brand-dark">{s.title}</h2>
            <ul className="mt-2 space-y-2">
              {s.items.map((item) => (
                <li key={item}>
                  <label className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3 hover:border-brand">
                    <input
                      type="checkbox"
                      checked={!!checked[item]}
                      onChange={() => toggle(item)}
                      className="mt-1 h-4 w-4 accent-brand"
                    />
                    <span className={checked[item] ? "text-slate-400 line-through" : ""}>
                      {item}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
