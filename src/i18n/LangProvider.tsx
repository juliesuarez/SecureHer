"use client";

import { createContext, useContext } from "react";
import { useRouter } from "next/navigation";
import { getDict, type Dict, type Lang } from "./dictionaries";

type LangContextValue = { lang: Lang; t: Dict; setLang: (lang: Lang) => void };

const LangContext = createContext<LangContextValue | null>(null);

// The server reads the language cookie and passes it in, so the first paint is
// already in the right language. Changing language writes the cookie and
// re-renders the server pages.
export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const router = useRouter();

  function setLang(next: Lang) {
    document.cookie = `secureher_lang=${next}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  }

  return (
    <LangContext.Provider value={{ lang, t: getDict(lang), setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}
