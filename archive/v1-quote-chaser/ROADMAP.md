# DAYMAKER — Roadmap

**Date:** 30 Nov 2026 · **Current phase:** Phase 1 complete (research). Awaiting founder approval to start week 1.

## Seasonality note (important)
Landscaping quote volume peaks from **March to June**. If we start in early December, the 30-day plan finishes in early January. That gives us **January–February to onboard customers before the spring rush**, which is good timing. The winter months suit discovery interviews too, because owners have more free time.

---

## 30-day launch plan

### Week 1 — Discovery, positioning, landing page and waitlist (Days 1–7)
| Day | Founder | Co-founder (Claude) |
|---|---|---|
| 1 | Approve the direction. Buy domain. Create the hello@ address. Check the UK IPO trademark register | Scaffold repo: Next.js + TS + Tailwind + Supabase; CI; design tokens; landing page skeleton |
| 2 | Recruit interviewees: 5 landscaping Facebook groups (follow group rules), local merchants, personal network, Instagram DMs to local landscapers. Target **20 interviews** | Landing page + waitlist (Supabase table, double opt-in via Resend), fake-door pricing section, analytics |
| 3–5 | Run interviews (script below). Film YouTube Day 1–3 content | Free tool #1: **Follow-up Message Writer** (public, rate-limited) |
| 6 | Synthesis: confirm or change the segment, pain ranking and pricing | Interview synthesis doc; update PRODUCT_SPEC |
| 7 | **Go/no-go:** ≥ 12 of 20 say unchased quotes are a top-3 problem **and** ≥ 6 would pay ≥ £19 → GO | DB schema + RLS + auth |

**Week 1 targets:** 20 interviews · 150 landing visitors · 40 waitlist signups · 10 people agree to be beta testers.

**Interview script (30 min; don't pitch until the end):**
1. Walk me through the last quote you sent. How did you send it? What happened next?
2. Out of your last 10 quotes, how many went quiet? What did you do?
3. How do you keep track of who you've quoted? (Ask to see it.)
4. How do you feel about chasing? What stops you?
5. How do you get reviews now? How many did you get last month?
6. What software do you pay for now? What do you pay? What do you hate about it?
7. If something chased your quotes in your own words, from your own WhatsApp, and you just tapped send, what would that be worth to you per month? (Then Van Westendorp: too cheap / cheap / expensive / too expensive.)
8. Can I show you a 2-minute prototype and get you on the beta?

### Week 2 — Build the MVP core and first tests (Days 8–14)
- Auth, onboarding (J1), quick capture (form + paste; voice by day 12), quotes pipeline, chase engine, AI follow-up drafts, WhatsApp/SMS/email sending, won/lost, Money board.
- Days 13–14: **5 beta users** onboarded **in person or over video**; observe time-to-first-follow-up. Fix the worst friction the same day.
- Founder: daily content, waitlist nurture email #1 ("what we're building, and why").

### Week 3 — Onboarding polish, reviews, billing, first paying customers (Days 15–21)
- Review requests, customers + consent fields, daily digest, Stripe billing (test mode → live after checklist), settings/export/delete, legal pages, admin, rate limits, Sentry.
- Expand the beta to 15–20 users. **Ask for payment on day 21** (founding offer at £24 Growth for life). Target: **5–10 paying customers.**
- Testimonials: only from real users, in their words, with written permission. No fabrication.

### Week 4 — Public launch and conversion optimisation (Days 22–30)
- Launch: YouTube launch video, Product Hunt (secondary; the audience is mostly not trades), landscaping Facebook groups (where rules allow), LinkedIn, UK trade forums, merchant counters, email to the waitlist.
- Free tool #2: Quote-Leak Calculator. First SEO page `/for/landscapers`.
- Conversion work: onboarding analytics funnel, fix drop-offs, pricing page tests.
- Target by day 30: **25 paying customers**, **≥ 40% activation**, **3 case studies in progress**.

**Realistic adjustment:** if week 1 interviews change the segment or core workflow, push week 2 back by up to a week rather than building the wrong thing. The content studio (Growth tier) is deliberately scheduled for **weeks 5–8**.

---

## Phase plan after day 30

| Phase | Weeks | Goal | Key deliverables |
|---|---|---|---|
| Growth features | 5–8 | Grow ARPU and give Growth a clear reason to upgrade | Content Studio, marketing calendar, campaigns (after legal review), insights, talk-your-quote |
| Retention | 9–12 | Churn < 5% | Weekly wins email, streaks, winter pause plan, annual plans, in-app NPS |
| Referral engine | 9–12 | 20% of signups from referrals | "Job done" shareable cards, give-a-month/get-a-month, portfolio pages |
| Expansion | 13–20 | Second segment | Painters/decorators templates and landing page; Tradify/Jobber CSV import; team seats |
| Integrations | 20+ | Lower friction | Google Business Profile reviews (after API approval), Xero/FreeAgent export, missed-call text-back |

## Milestones
- **M1 (Day 7):** go/no-go on evidence.
- **M2 (Day 21):** first £ of revenue.
- **M3 (Day 30):** 25 paying customers, public launch.
- **M4 (Month 3):** 100 paying customers, ramen-profitable trajectory, churn measured.
- **M5 (Month 6):** 250 paying customers, second segment live.

---

## Deployment checklist (before paid launch)
- [ ] All env vars set in Vercel (production + preview), none committed; `.env.example` is current
- [ ] Supabase: RLS enabled on every table (`select tablename from pg_tables where rowsecurity = false` returns only allow-listed tables); Pro plan; backups on; EU region
- [ ] Auth: email templates branded; redirect URLs allow-listed; Google OAuth consent screen verified
- [ ] Stripe: live keys; products/prices created; webhook endpoint + signing secret; Customer Portal configured; test-mode suite passed (success, decline `4000 0000 0000 0002`, 3DS `4000 0025 0000 3155`, cancellation, past_due)
- [ ] Resend: domain verified (SPF, DKIM, DMARC); unsubscribe links work
- [ ] Claude API: key in env; per-tenant quotas; spending limit set in the console; refusal/error fallbacks tested
- [ ] Sentry DSN set; error alerts to email
- [ ] Rate limits active on AI, auth and public tools
- [ ] Legal: privacy, terms, DPA, cookies pages; ICO fee paid; sub-processor list
- [ ] Data export and account deletion tested end to end
- [ ] Playwright e2e passing on mobile (iPhone 14 emulation) and desktop
- [ ] Lighthouse: accessibility ≥ 95, performance ≥ 85 on landing
- [ ] Status / support email monitored; help articles for the top 5 questions
