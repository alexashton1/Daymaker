# DAYMAKER ☀️

> **Win the quotes you've already sent.** DAYMAKER is a friendly AI assistant for UK landscapers and garden-improvement trades. It chases every quote in your own words from your own WhatsApp, asks happy customers for reviews, and turns finished jobs into posts.

**Status:** Phase 1 (market research and MVP specification) is complete and waiting for founder approval. No application code has been written yet.

## Documents
| Doc | What's in it |
|---|---|
| [MARKET_RESEARCH.md](MARKET_RESEARCH.md) | Executive summary, 15 scored opportunities, demand evidence, top 5, recommendation, risks, sources |
| [COMPETITOR_ANALYSIS.md](COMPETITOR_ANALYSIS.md) | Landscape map, competitor table, complaints to exploit, defensibility |
| [PRODUCT_SPEC.md](PRODUCT_SPEC.md) | Vision, persona, brand, IA, user journeys, features, data model, architecture, security, GDPR/PECR, **MVP spec** |
| [FINANCIAL_MODEL.md](FINANCIAL_MODEL.md) | Pricing, unit economics, 10→1,000 customer scenarios, LTV/CAC, break-even, launch budget |
| [ROADMAP.md](ROADMAP.md) | 30-day launch plan, later phases, deployment checklist |
| [MARKETING_PLAN.md](MARKETING_PLAN.md) | First 100 customers, funnel, social media machine, growth engine, partnerships |
| [CONTENT_CALENDAR.md](CONTENT_CALENDAR.md) | 30-day "Van Office" calendar + full production packs for the first videos |
| [CHANGELOG.md](CHANGELOG.md) | History of changes |
| [.env.example](.env.example) | Environment variables the app will need |

## Planned stack
Next.js (App Router) + TypeScript · Tailwind CSS · Supabase (Postgres + RLS, Auth, Storage) · Stripe Billing · Resend · Claude API · Vercel · Sentry.

## Configuration (once building starts)
Copy `.env.example` to `.env.local` and fill in the values. Each variable says where to get it. Never commit `.env.local`.
