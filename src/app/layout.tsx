import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import { getLang } from "@/i18n/server";
import { getDict } from "@/i18n/dictionaries";
import { LangProvider } from "@/i18n/LangProvider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { QuickExit } from "@/components/QuickExit";
import { Icon, type IconName } from "@/components/Icon";

export const metadata: Metadata = {
  title: "SecureHer — Is this message a scam?",
  description:
    "Forward or paste any suspicious message and get an instant answer in Luganda, Runyankole, Swahili or English. Built for women in Uganda.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#6d28d9",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = getLang();
  const t = getDict(lang);
  const showDraft = !t.reviewed && process.env.NODE_ENV !== "production";

  const links: { href: string; label: string; icon: IconName }[] = [
    { href: "/", label: t.nav.check, icon: "search" },
    { href: "/learn", label: t.nav.learn, icon: "book" },
    { href: "/resources", label: t.nav.help, icon: "help" },
    { href: "/report", label: t.nav.report, icon: "report" },
    { href: "/dashboard", label: t.nav.myReports, icon: "folder" },
  ];

  return (
    <html lang={lang}>
      <body>
        <LangProvider lang={lang}>
          <header className="sticky top-0 z-10 border-b border-slate-200 bg-white">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 pt-3 sm:px-4">
              <Link href="/" className="inline-flex items-center gap-1.5 whitespace-nowrap text-lg font-extrabold text-brand sm:text-xl">
                <Icon name="shield" className="h-6 w-6" />
                SecureHer
              </Link>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <LanguageSwitcher />
                <QuickExit />
              </div>
            </div>
            <nav aria-label="Main navigation" className="mx-auto max-w-5xl overflow-x-auto px-4 pb-2 pt-2">
              <ul className="flex gap-1 whitespace-nowrap text-base font-medium">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 hover:bg-brand-light hover:text-brand-dark">
                      <Icon name={l.icon} className="h-4 w-4" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </header>
          <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
          <footer className="mx-auto max-w-5xl space-y-1 px-4 py-8 text-sm text-slate-600">
            <p className="flex items-center gap-1.5 font-semibold"><Icon name="siren" className="h-4 w-4 text-red-600" /> {t.footer}</p>
            <p>SecureHer · Uganda · Built by Julie Nakawesi</p>
            {showDraft && <p className="flex items-center gap-1.5 text-amber-700"><Icon name="warning" className="h-4 w-4" /> {t.draft}</p>}
          </footer>
        </LangProvider>
      </body>
    </html>
  );
}
