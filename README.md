# SecureHer — Digital Safety & Incident Response Toolkit

A web app that helps women assess their digital risk, learn about threats, and
**report cyber incidents to get immediate AI guidance** — with a private
dashboard to track status.

Women Techsters Bootcamp 5.1 · Group 11.

## Stack

- **Next.js 14** (App Router, TypeScript) — UI **and** serverless API routes
- **Supabase** — auth (passwordless magic link) + Postgres with Row-Level Security
- **Google Gemini** — incident severity classification + first-response guidance
- **Tailwind CSS** — accessible, responsive UI
- **Vercel** — free hosting (HTTPS + serverless functions)

## Features

| # | Feature | Route | Notes |
|---|---------|-------|-------|
| 1 | Risk assessment + score | `/assessment` | Deterministic MVP (no backend). AI upgrade = next step. |
| 2 | Threat knowledge hub | `/learn` | Static content |
| 3 | Safety checklist | `/checklist` | Progress saved in browser |
| 4 | **Incident reporting & response** ⭐ | `/report`, `/dashboard` | AI classify + first-response + tracking |
| 5 | Emergency resources | `/resources` | Static directory |

## Local setup

1. **Install Node 18.18+** (https://nodejs.org).
2. Install deps:
   ```bash
   npm install
   ```
3. **Supabase**: create a free project at https://supabase.com → open **SQL Editor**
   → paste and run [`supabase/schema.sql`](supabase/schema.sql).
4. **Env**: copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase → Project Settings → API
   - `GEMINI_API_KEY` — https://aistudio.google.com/app/apikey (free)
5. Run:
   ```bash
   npm run dev
   ```
   Open http://localhost:3000.

> Magic-link email: in Supabase → Authentication → URL Configuration, add
> `http://localhost:3000/auth/callback` (and your Vercel URL) as a redirect URL.

## Deploy (Vercel, free)

1. Push this repo to GitHub.
2. Import it at https://vercel.com/new.
3. Add the same env vars in **Project → Settings → Environment Variables**
   (set `NEXT_PUBLIC_SITE_URL` to your Vercel URL).
4. Deploy. Add `https://<your-app>.vercel.app/auth/callback` to Supabase redirect URLs.

## Security model (why this is safe)

- **AI key never reaches the browser.** Gemini is called only in the server route
  `src/app/api/incidents/route.ts`. `GEMINI_API_KEY` has no `NEXT_PUBLIC_` prefix.
- **Row-Level Security** on every table (`supabase/schema.sql`) — a user can only
  read/write their own incidents and assessments. Default-deny.
- **Passwordless auth** (magic link) — no passwords to store or leak.
- **Input validation** with Zod before anything touches the AI or DB (`src/lib/validation.ts`).
- **Prompt-injection guard** — user text is fenced and treated as untrusted data
  in the AI prompt (`src/lib/ai/classify.ts`); AI output is schema-validated and
  never drives privileged actions.
- **Deterministic fallback** — if the AI call fails, the rule-based classifier
  still returns severity + guidance, so the app never breaks in a demo.
- **Rate limiting** on the AI endpoint (`src/lib/rate-limit.ts`).
- **Security headers + CSP** in `next.config.mjs`.
- **Minimise PII** — don't paste passwords/OTPs; incident text is not logged.

## Next steps (post-MVP)

- **AI risk assessment**: add `src/app/api/assess/route.ts` mirroring the incidents
  route to generate personalised recommendations from Gemini; store in `assessments`.
- Incident **status updates** (new → in progress → resolved) from the dashboard.
- Email confirmation on new reports.
- Move rate limiting to Upstash Redis for multi-instance.

## Project layout

```
src/
  app/
    page.tsx              landing
    report/               incident form (⭐)
    dashboard/            user's reports (RLS)
    assessment/           risk score
    learn/ checklist/ resources/   static features
    api/incidents/route.ts   validate → classify → insert (server-only AI)
    auth/callback/route.ts   magic-link exchange
  lib/
    ai/classify.ts        Gemini + rubric + fallback + injection guard
    supabase/             browser + server clients
    validation.ts  rate-limit.ts  types.ts
  components/             AuthForm, SeverityBadge
supabase/schema.sql       tables + RLS
```
