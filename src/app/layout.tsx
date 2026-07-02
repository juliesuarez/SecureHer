import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "SecureHer — Digital Safety Toolkit",
  description:
    "A digital safety and incident response toolkit for women. Assess your risk, learn, and report cyber incidents to get immediate guidance.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-slate-200 bg-white">
          <nav
            className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4"
            aria-label="Main navigation"
          >
            <Link href="/" className="text-lg font-bold text-brand">
              SecureHer
            </Link>
            <ul className="flex items-center gap-4 text-sm font-medium">
              <li>
                <Link href="/assessment" className="hover:text-brand">
                  Risk Check
                </Link>
              </li>
              <li>
                <Link href="/report" className="hover:text-brand">
                  Report Incident
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-brand">
                  My Reports
                </Link>
              </li>
            </ul>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-5xl px-4 py-8 text-xs text-slate-500">
          SecureHer · Women Techsters Bootcamp 5.1 · Group 11. If you are in
          immediate danger, contact local emergency services.
        </footer>
      </body>
    </html>
  );
}
