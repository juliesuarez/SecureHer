"use client";

import { Globe } from "lucide-react";
import { LANGS, type Lang } from "@/i18n/dictionaries";
import { useLang } from "@/i18n/LangProvider";

export function LanguageSwitcher() {
  const { lang, t, setLang } = useLang();
  return (
    <label className="flex items-center gap-1 text-sm">
      <Globe aria-hidden className="hidden h-4 w-4 text-slate-500 sm:block" />
      <span className="sr-only">{t.language}</span>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
        className="max-w-[7.5rem] rounded-lg border border-slate-300 bg-white px-1.5 py-1.5 text-sm font-medium"
      >
        {LANGS.map((l) => (
          <option key={l.code} value={l.code}>
            {l.name}
          </option>
        ))}
      </select>
    </label>
  );
}
