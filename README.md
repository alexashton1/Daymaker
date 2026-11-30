# DAYMAKER ☀️

> **Win the quotes you've already sent.** DAYMAKER is a friendly AI assistant for UK landscapers and garden-improvement trades. It chases every quote in your own words from your own WhatsApp, asks happy customers for reviews, and turns finished jobs into posts.

**Status:** Direction changed on 30 Nov 2026. DAYMAKER is now a **free "proof of work" page for small service businesses**: snap a before and an after photo, and get a public page, a short video and reviews, with a badge that spreads the product. Read **[STRATEGY.md](STRATEGY.md)**. Awaiting founder go-ahead; no app code yet.

## Documents
| Doc | What's in it |
|---|---|
| [STRATEGY.md](STRATEGY.md) | **Current plan**: the decision, why it fits a solo founder, the product, the step-by-step growth plan, money, risks |
| [CHANGELOG.md](CHANGELOG.md) | History of changes |
| [.env.example](.env.example) | Environment variables the app will need |
| [archive/v1-quote-chaser/](archive/v1-quote-chaser/) | The first plan (quote chaser for UK landscapers) and its research. Kept for reference; much of the market research is still useful |

## Planned stack
Next.js (App Router) + TypeScript · Tailwind CSS · Supabase (Postgres + RLS, Auth, Storage) · Stripe Billing · Resend · Claude API · Vercel · Sentry.

## Configuration (once building starts)
Copy `.env.example` to `.env.local` and fill in the values. Each variable says where to get it. Never commit `.env.local`.
