"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { useLang } from "@/i18n/LangProvider";

// For someone checking a message on a phone that another person may be
// watching: one tap (or the Esc key) replaces this page with a neutral site,
// so "Back" does not return here.
function leave() {
  window.location.replace("https://www.google.com/");
}

export function QuickExit() {
  const { t } = useLang();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") leave();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <button
      type="button"
      onClick={leave}
      title={t.quickExitHint}
      className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg bg-slate-800 px-3 py-1.5 text-sm font-semibold text-white hover:bg-slate-900"
    >
      <X aria-hidden className="h-4 w-4" strokeWidth={2.5} />
      <span className="hidden sm:inline">{t.quickExit}</span>
      <span className="sm:hidden">{t.quickExitShort}</span>
    </button>
  );
}
