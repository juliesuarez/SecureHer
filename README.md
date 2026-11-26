# SecureHer — Is this message a scam?

**Problem:** Young women in Uganda manage their money, jobs and businesses on their
phones, but when a suspicious message arrives they have no quick, private way to
check if it's real in their own language, so scammers take their money, photos and
confidence.

**Solution:** SecureHer lets her forward or paste any suspicious message on WhatsApp
or the web and get an instant 🔴/🟠/🟢 answer, with what to do next, in Luganda,
Runyankole, Swahili or English, by text or voice. She doesn't need an account, and
her message isn't stored.

Built for the kood/Garage48 Empowering Women Uganda Hackathon (Kampala, Dec 2026).
Started as a Women Techsters Bootcamp 5.1 project (Group 11) and rebuilt for Uganda.

## Features

| Feature | Where | Login? |
|---|---|---|
| ⭐ **Is this a scam?** Paste text or a screenshot and get a verdict, the reason and next steps | `/` | No |
| ⭐ **WhatsApp bot**: forward a message, get the verdict back | `/api/whatsapp` | No |
| 🌍 **4 languages**: English, Luganda, Runyankole, Kiswahili | language picker | No |
| 🔊 **Read it to me** (when the phone has a voice for the language) | verdict screen | No |
| 🚩 **Anonymous scam reports** and a weekly counter | verdict screen, home | No |
| ✕ **Quick exit**: one tap (or Esc) leaves the site | every page | No |
| 📖 **Common scams in Uganda**, with examples | `/learn` | No |
| 🆘 **Get help in Uganda**: police, MTN/Airtel, UCC, PDPO, support groups | `/resources` | No |
| ✅ Safety checklist, including mobile money and WhatsApp | `/checklist` | No |
| 📊 Safety check-up score | `/assessment` | Optional |
| 📝 Incident report with AI triage and a private dashboard | `/report`, `/dashboard` | Yes |

## Run it locally

1. Install **Node 18.18+**, then run `npm install`.
2. `npm run dev` and open http://localhost:3000.

**That's it: with no settings at all, the app works using its built-in rules.** That
keeps the demo safe if the Wi-Fi or the AI fails. To switch on the extras, copy
`.env.example` to `.env.local` and fill in:

- **AI answers (recommended):** `GEMINI_API_KEY` (free at https://aistudio.google.com/app/apikey).
  If AI stops working, check that `GEMINI_MODEL` is still a current model name.
- **Login, saved reports and the scam counter:** create a free Supabase project. In the
  SQL Editor, run `supabase/schema.sql` and then `supabase/scam_reports.sql`. Add
  `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Under
  Authentication → URL Configuration, add `http://localhost:3000/auth/callback`.

## WhatsApp bot

The bot uses the **Meta WhatsApp Cloud API**. Meta gives you a free test phone number,
which is enough for the demo.

1. Create an app at https://developers.facebook.com → add the **WhatsApp** product.
2. From *WhatsApp → API Setup*, copy the **access token** and the **phone number ID**.
   Add your own phone as a test recipient.
3. From *App settings → Basic*, copy the **app secret**.
4. Deploy the app (see below), then in *WhatsApp → Configuration* set the webhook URL
   to `https://<your-app>.vercel.app/api/whatsapp` and the verify token to the value
   of your `WHATSAPP_VERIFY_TOKEN`. Subscribe to **messages**.
5. Set the `WHATSAPP_*` variables from `.env.example` in Vercel.

Users send *Luganda*, *Runyankole*, *Swahili* or *English* to change language. The
chosen language is kept in memory only and resets when the server restarts.

## Deploy (Vercel, free)

Import the GitHub repo at https://vercel.com/new, add the env vars, and deploy. Then
add `https://<your-app>.vercel.app/auth/callback` to the Supabase redirect URLs.

## ⚠️ Before Demo Day: things a human must check

- [ ] Every item marked `verify: true` in `src/lib/uganda.ts`: phone numbers and links
      for the police, MTN, Airtel, UCC, PDPO, CERT.UG, Sauti 116, FIDA, WOUGNET,
      Unwanted Witness. In development they show a yellow **needs checking** tag.
- [ ] **Luganda and Runyankole** text in `src/i18n/dictionaries.ts` are draft
      machine translations. A native speaker must check them, then set
      `reviewed: true`. Also check the Swahili.
- [ ] Ask a native speaker to rate the AI's answers in Luganda and Runyankole.
- [ ] Replace the demo example messages with real (anonymised) ones you collected.

## Security and privacy

- **Messages are never stored or logged.** The scam check is stateless.
- **Personal data is masked before the AI sees it**: Ugandan phone numbers,
  transaction IDs (8+ digits) and emails (`src/lib/scam/check.ts`).
- **Scam reports are anonymous**: only the scam type and the date are stored. No one
  can read the rows; the public sees only the weekly count (`supabase/scam_reports.sql`).
- **The AI key and WhatsApp secrets never reach the browser** (no `NEXT_PUBLIC_` prefix).
- **Every WhatsApp webhook call is signature-checked** with the Meta app secret.
- **Prompt-injection guard:** the message is fenced as untrusted data, the AI output
  is schema-validated, and messages that try to give the AI orders are flagged.
- **Rule-based fallback** if the AI fails, so the user always gets an answer.
- **Rate limiting** on every AI endpoint; Zod validation on every input.
- **Row-Level Security** on all tables; security headers and a CSP in `next.config.mjs`.
- **Quick exit** for women whose phones may be watched.

## Project layout

```
src/
  app/
    page.tsx                 home = the scam checker
    api/check/               POST: is this a scam? (web)
    api/whatsapp/            WhatsApp Cloud API webhook
    api/scam-reports/        anonymous reports + weekly count
    learn/ resources/ checklist/ assessment/ report/ dashboard/
  components/                ScamChecker, SpeakButton, LanguageSwitcher, QuickExit…
  i18n/dictionaries.ts       ALL UI text, one block per language: add languages here
  lib/
    uganda.ts                ALL Uganda content: help channels, scams, rules, AI context
    scam/check.ts            the checker: masking, AI, rule-based fallback
    ai/                      incident triage + safety check-up advice
supabase/                    schema.sql, scam_reports.sql
```

## Adding a language (Acholi, Ateso, Lugbara, Lusoga…)

Copy the `en` block in `src/i18n/dictionaries.ts`, translate it, and add it to
`LANGS` and `DICTS`. The AI answers in the new language automatically.
