# DAYMAKER — Product Specification & MVP

**Version:** 0.1 (pre-build, awaiting founder approval) · **Date:** 30 Nov 2026

---

## 1. Vision

> **DAYMAKER makes sure no good job slips away.** It's the organised, upbeat assistant a small trade business can't afford to hire. It chases every quote, asks every happy customer for a review, and turns finished work into the marketing that wins the next job.

**Promise to the customer:** *"Win more of the quotes you've already sent. Five minutes to set up. No new system to learn."*

**North-star metric:** **£ won after a DAYMAKER follow-up, per active customer, per month.** This counts only jobs the user marks as won after a DAYMAKER-assisted follow-up. It is reported separately from total pipeline value.

## 2. Initial customer (beachhead)

**Primary persona: "Dan the landscaper"** [E, to be validated in week 1 interviews]
- 38, runs a 2-person landscaping business in a UK town. Patios, fencing, turfing, planting.
- Sends about 25 quotes/month from March to September and about 8/month in winter. Average quote £3,500 (range £400–£15k).
- Quotes are written in the evening (Word template, Tradify, or a WhatsApp message with a price).
- Gets leads from Facebook groups, word of mouth, Checkatrade and van signage.
- "I'm rubbish at chasing. It feels desperate. Then I find out they went with someone else."
- Has 31 Google reviews and knows more would help, but forgets to ask.
- Posts on Facebook and Instagram "when I remember". Has hundreds of before/after photos on his phone.
- Uses: iPhone, WhatsApp all day, Gmail, a banking app. Patient with apps for 5 minutes, not 50.

**Secondary personas (later):** painters and decorators, fencing and driveway installers, roofers, kitchen and bathroom fitters.

**Anti-personas (not now):** emergency trades (their pain is the phone), cleaning rounds (served by Squeegee), firms with more than 20 staff (served by ServiceTitan and Avoca).

## 3. Brand personality

- **Voice:** a cheerful, competent mate who's good with admin. Short sentences, UK English, plain words. Encouraging, never smug. Examples: *"Morning Dan ☀️ Three quotes worth £7,850 could use a nudge today."* *"Nice one, that's £4,200 won. Want to ask them for a review while they're happy?"*
- **Visual identity:**
  - Typography: **Bricolage Grotesque** (headings, characterful) + **Inter** (UI/body).
  - Palette: **Sunrise Coral** `#FF6B4A` (primary action), **Deep Ink** `#14213D` (text), **Fresh Mint** `#2EC4A6` (success / won £), **Sunbeam** `#FFC94A` (highlights, celebration), **Cloud** `#F7F5F2` (warm background). Dark mode equivalents are defined as tokens.
  - Shape: generous 16px radius cards, soft shadows, chunky 48px+ touch targets (used with gloves and dirty hands).
  - Motion: 150–250ms ease-out transitions; a "confetti burst" only on **won** jobs and milestones (respects `prefers-reduced-motion`).
  - Mascot/mark: a rising sun inside a speech bubble ("making your day" + "messages").
- **Delight moments:** the morning chase list ("3 nudges, 2 minutes"), a won-job celebration, a weekly "Your week in wins" email, streaks ("5 days in a row with every quote chased"), and a season-to-date "Money you'd have missed" counter.
- **Accessibility:** WCAG 2.2 AA contrast, full keyboard navigation, screen-reader labels, no colour-only meaning, 16px minimum body text.

## 4. Information architecture

```
Public site
├── /                      Landing (hero: "Win the quotes you've already sent")
├── /pricing
├── /tools/follow-up-writer   FREE tool (no signup): generates a quote follow-up message
├── /tools/quote-leak-calculator  FREE tool: "How much are unchased quotes costing you?"
├── /for/landscapers       Industry landing page (SEO)
├── /blog                  (phase 2)
├── /legal/privacy, /legal/terms, /legal/dpa, /legal/cookies
└── /login, /signup, /auth/callback

App (authenticated)  — mobile-first bottom nav: Today · Quotes · Customers · Studio · More
├── /app/today             Daily chase list + Money board + nudges (home)
├── /app/quotes            Pipeline: New → Sent → Chasing → Won / Lost  (list + board)
│   └── /app/quotes/[id]   Quote detail: timeline, AI follow-up drafts, mark won/lost
├── /app/capture           Quick capture (voice / form / photo / paste)  [floating + button]
├── /app/customers         Customer list, consent status
│   └── /app/customers/[id]
├── /app/reviews           Review requests: queue + sent + results
├── /app/studio            Content studio: job → posts/scripts; library      [Growth]
├── /app/calendar          Marketing calendar                                [Growth]
├── /app/insights          Win rate, by source, by value band, response time [Growth]
├── /app/settings          Business profile, tone of voice, templates, review link,
│                          sending channels, team [Pro], data export/delete
├── /app/billing           Plan, Stripe customer portal
├── /app/help              Help articles, contact, feedback
└── /admin                 Internal admin (role-gated): users, tenants, usage, AI cost, flags
```

## 5. Core user journeys

### J1 — Onboarding to first value in under 5 minutes
1. Sign up (email magic link or Google). **30s**
2. "What's your business called? What do you do?" (trade picker; landscaping is the default for the beachhead). Paste your Google review link (with help finding it). **60s**
3. "How do you like to talk to customers?" Pick a tone (Friendly / Professional / Straight-talking) and edit a sample sentence. This sets tone-of-voice. **45s**
4. "Add a quote you've sent recently that you haven't heard back on." Hold-to-talk voice note, or a 4-field form (name, phone/email, job, £, date sent). **60s**
5. DAYMAKER shows: *"Here's a friendly nudge for Sarah about her £3,400 patio quote."* The user taps **Send on WhatsApp**, which opens WhatsApp with the message prefilled. **30s** ✅ **First value achieved.**
6. Celebrate, then a prompt to add 2 more quotes ("Most people find £££ in their first 3"), plus an optional daily digest time.

**Activation metric:** at least 3 quotes captured and at least 1 follow-up sent within 48 hours of signup.

### J2 — Daily chase ritual (the habit)
A morning digest email or push ("3 nudges today · £7,850 in play") → Today screen → for each card: draft shown → *Edit* / *Send on WhatsApp* / *Send SMS* / *Email* / *Snooze* / *Mark won* / *Mark lost* → when sent, the next follow-up is scheduled automatically (default cadence: day 2, day 6, day 13, then a "close the loop" message on day 21; editable).

### J3 — Won → review → content
Mark won (enter final £) → 🎉 → "Ask for a review when the job's finished?" → schedule for the completion date → on that day, a review request draft (with the Google review link) to send via own WhatsApp/SMS → "Add before/after photos?" → Studio generates posts.

### J4 — Lost → learn
Mark lost → one-tap reason (price / timing / went with someone else / no response / other) → feeds Insights ("You lose 40% on price for jobs under £1k: consider a minimum call-out").

### J5 — Seasonal campaign (Growth)
"Spring is coming. 23 past customers might want garden work." → only contacts with a valid marketing basis (consent or soft opt-in) are included → AI drafts → user approves → sent via email (Resend), or a WhatsApp list the user taps through.

## 6. Feature specification

### 6.1 MVP (must ship for paid launch)

| # | Feature | Description | Acceptance criteria |
|---|---|---|---|
| F1 | Auth & tenancy | Supabase Auth (magic link + Google OAuth). Every user belongs to a `business` (tenant) | RLS denies cross-tenant reads/writes (tested); sessions expire; logout clears cookies |
| F2 | Onboarding | Flow in J1 with progress indicator | Median time to first follow-up < 5 min in usability tests |
| F3 | Quick capture | Form + voice note (speech-to-text → AI extraction → confirm screen) + paste text (e.g. a forwarded quote email) | Extraction shows each field for confirmation; nothing is saved without the user confirming; works on mobile Safari and Chrome |
| F4 | Quotes pipeline | List + board, statuses, value, source, sent date, next-chase date | CRUD works; filters; mobile list view; empty states |
| F5 | Chase engine | Per-quote follow-up schedule; Today list; snooze; stop when won/lost | Scheduling is deterministic; time zone Europe/London; no duplicates |
| F6 | AI follow-up drafts | Personalised drafts using quote facts + tone profile + step in sequence | Never invents prices, dates or facts not in the record; editable; regenerate; rate-limited |
| F7 | Send via own channels | `wa.me` link with prefilled text, `sms:` link, email via Resend (from `name@send.daymaker…` with reply-to = owner) | Message logged as "sent by user" only when the user confirms it was sent (for deep links) or Resend accepts it (email). We **never** claim delivery we can't verify |
| F8 | Won/lost tracking | Final value, reason, celebration | Won £ and pipeline £ are labelled and stored separately |
| F9 | Review requests | After a won job: draft + Google review link; track "asked" and the user-reported "reviewed" | No incentive language (Google policy); one request + max one reminder |
| F10 | Customers | List, contact details, notes, consent/legal basis fields, history | Export CSV; delete customer (hard delete + audit) |
| F11 | Money board | Open pipeline £ (potential), won this month £ (actual), won after follow-up £, win rate, reviews asked | Clear labels: "Potential" vs "Won" |
| F12 | Billing | Stripe Checkout + Customer Portal; plans and quotas; webhooks; 14-day trial on Growth | Test-mode tests for success, failure, cancellation and dunning; access gated by subscription status |
| F13 | Notifications | Daily digest email (Resend); weekly wins email | Unsubscribe link; user-chosen time |
| F14 | Settings & GDPR | Business profile, tone, templates, cadence, export all data (JSON/CSV), delete account | Deletion removes tenant data within 30 days (immediate soft delete + scheduled purge) |
| F15 | Admin | Role-gated `/admin`: tenants, plans, usage, AI spend, error log links, feature flags | Admin role checked server-side; actions audit-logged |
| F16 | Free tools | Follow-up writer + quote-leak calculator (public, rate-limited, no PII stored) | Rate limit per IP; CTA to sign up |
| F17 | Legal pages | Privacy, terms, DPA, cookies; cookie banner only if non-essential cookies are used | Reviewed against ICO guidance |

### 6.2 Growth tier (weeks 5–8)
- **F18 Content Studio:** pick a won job, add photos and notes, then generate an Instagram caption, a Facebook post, a Shorts/TikTok 30s script with shot list, a before/after caption, and a promo email. Uses **only** real job facts. Includes a "posted" checklist and copy/download buttons. Direct posting comes later via Meta APIs if approved.
- **F19 Marketing calendar:** a seasonal UK landscaping calendar (e.g. "Spring garden prep", "Fence storm-repair season") + scheduled content items with statuses.
- **F20 Campaigns:** consent-aware audience builder → drafts → approve → send (email via Resend; WhatsApp tap-through).
- **F21 Insights:** win rate by source, value band, response speed, day-of-week; lost-reason breakdown; actionable AI recommendations labelled as suggestions.
- **F22 Talk-your-quote:** voice walkthrough → structured line items → copy into the user's quote tool or generate a simple PDF quote.

### 6.3 Later (Pro / v2)
Team seats and roles · public portfolio page (`daymaker.app/b/dan-landscapes`: reviews + before/afters + "Request a quote" form, which also drives referrals) · enquiry inbox (web form + forward-to address) · Google Business Profile review-reply drafts (needs API access approval) · Tradify/Jobber import · Xero/FreeAgent export · missed-call text-back (Twilio) · payment chasing · AI photo estimating (research).

### 6.4 "I don't know how I managed without it" features (ideas backlog, ranked)
1. **"Money you'd have missed" counter:** £ won after a follow-up the owner would not otherwise have sent.
2. **Smart timing:** learns when each customer tends to reply (e.g. evenings) and suggests send times.
3. **Ghost-buster message:** a polite "close the loop" final message that historically gets replies ("Totally fine if you've gone another way, just let me know so I can free up the slot").
4. **Quote-night helper:** talk-your-quote turns 40 minutes of evening paperwork into 5.
5. **Lead-source scorecard:** "Checkatrade cost £180 this month and won you £2,300 of work."
6. **Weather-aware nudges:** "Sunny weekend ahead. A good time to nudge outdoor quotes." (Met Office/Open-Meteo free API.)
7. **Shareable "job done" card:** a branded before/after image with a review link that customers forward to friends. A referral engine with no ads.

## 7. Component hierarchy (design system)

```
Tokens (color, type scale, radius, spacing, motion, shadows; light/dark)
└── Primitives: Button, IconButton, Input, Textarea, Select, Checkbox, Switch, Badge,
    Avatar, Card, Sheet (mobile bottom sheet), Dialog, Toast, Tooltip, Skeleton,
    ProgressRing, EmptyState, Money (formats £ + labels Potential/Won), Stat
└── Composites: AppShell (sidebar desktop / bottom-nav mobile), PageHeader,
    QuoteCard, ChaseCard (draft + actions), Timeline, PipelineBoard, CustomerRow,
    VoiceRecorder, ConsentBadge, PlanGate (upsell), Celebration, DigestPreview,
    StudioOutputCard, CalendarGrid, ChartCard
└── Pages: as per IA
```
Built with Tailwind CSS + Radix primitives (via shadcn/ui-style local components we own), plus Framer Motion for motion.

## 8. Data model (PostgreSQL / Supabase)

All tenant tables carry `business_id` and have RLS: `business_id IN (select business_id from memberships where user_id = auth.uid())`.

| Table | Key columns |
|---|---|
| `businesses` | id, name, trade, town, google_review_url, tone_profile (jsonb), timezone, plan, stripe_customer_id, subscription_status, ai_actions_used, ai_period_start, created_at, deleted_at |
| `memberships` | user_id → auth.users, business_id, role (`owner`/`member`), created_at |
| `customers` | id, business_id, name, phone, email, postcode_area, source, marketing_basis (`none`/`consent`/`soft_opt_in`), consent_recorded_at, consent_evidence, opted_out_at, notes, created_at |
| `quotes` | id, business_id, customer_id, title, description, amount_pence, currency, sent_at, status (`draft`/`sent`/`chasing`/`won`/`lost`/`archived`), won_amount_pence, won_at, lost_reason, source, next_chase_at, chase_step, completed_at, created_at |
| `messages` | id, business_id, quote_id?, customer_id, kind (`follow_up`/`review_request`/`campaign`/`other`), category (`service`/`marketing`), channel (`whatsapp_link`/`sms_link`/`email`), body, ai_generated bool, status (`draft`/`approved`/`sent_confirmed`/`sent_email_accepted`/`failed`), approved_by, sent_at, provider_id |
| `review_requests` | id, business_id, quote_id, customer_id, scheduled_for, sent_at, reminder_sent_at, outcome (`unknown`/`reviewed`/`declined`) |
| `jobs_media` | id, business_id, quote_id, storage_path, kind (`before`/`after`/`other`), created_at |
| `content_items` | id, business_id, quote_id?, platform, format, body (jsonb), status (`idea`/`script`/`ready`/`scheduled`/`published`), scheduled_for, published_url |
| `ai_events` | id, business_id, feature, model, input_tokens, output_tokens, cost_micros, latency_ms, status, created_at (metering + cost) |
| `audit_log` | id, business_id?, actor_user_id, action, entity, entity_id, metadata, created_at |
| `admin_users` | user_id (platform admins; checked server-side only) |
| `stripe_events` | id (Stripe event id, idempotency), type, processed_at |

Storage: Supabase Storage bucket `job-media`, path `business_id/quote_id/file`, with RLS policies on `storage.objects`.

## 9. Technical architecture

| Layer | Choice | Why |
|---|---|---|
| App framework | **Next.js (App Router) + TypeScript** | One codebase for marketing site, app and API routes; great on Vercel |
| Styling | **Tailwind CSS** + local Radix-based components | Fast, consistent design system |
| DB / Auth / Storage | **Supabase** (Postgres, RLS, Auth, Storage) | Row-level security for tenant isolation; generous free tier; EU region (London `eu-west-2` if available, else Frankfurt) for GDPR |
| Payments | **Stripe** Billing (Checkout, Customer Portal, webhooks) | UK cards 1.5% + 20p [V] |
| Email | **Resend** (transactional + campaign sends) | Free 3k/month to start [R]; React Email templates |
| AI | **Claude API** (Anthropic). Default model `claude-opus-5-5` for drafting quality; structured outputs for extraction; per-plan quotas | Quality of tone matters most; costs modelled in FINANCIAL_MODEL.md. Cheaper models (Claude Sonnet 5.5 / Haiku 5.5) are an option the founder can choose for high-volume routes |
| Speech-to-text | Browser recording → server transcription (provider decided in build: evaluate cost and UK accent accuracy) | Voice capture is key to low friction |
| Hosting | **Vercel** (Pro required for commercial use [R]) | Zero-ops, preview deploys |
| Scheduled jobs | Vercel Cron / Supabase `pg_cron` → API route that computes Today lists and digests | No extra infrastructure |
| Monitoring | Sentry (free tier) + structured logs + `ai_events` cost table | Error monitoring from day one |
| Rate limiting | Postgres-backed token bucket (or Upstash free tier) on AI routes, auth and public tools | Abuse and cost protection |
| Analytics | Plausible or PostHog (EU, cookieless mode) | Funnel metrics without a cookie banner |

```
Browser/PWA ──► Next.js (Vercel)
                 ├─ Server Components / Route Handlers (auth via Supabase SSR cookies)
                 ├─ /api/ai/*  ──► Claude API (server-only key, quotas, logging)
                 ├─ /api/stripe/webhook ──► Stripe (signature verified, idempotent)
                 ├─ /api/cron/* (secret-protected) ──► digests, chase scheduling
                 └─ Supabase (Postgres + RLS, Storage, Auth)
                       ▲
                 Resend (email)   Sentry (errors)
```

## 10. Security model

- **Tenant isolation:** RLS on every tenant table; the service-role key is used only in server code for webhooks and cron, and always filters by `business_id`; automated tests try cross-tenant access with two users.
- **AuthN/AuthZ:** Supabase Auth; server-side session checks in every route handler; admin role from the `admin_users` table (never from client claims).
- **Secrets:** environment variables only (`.env.example` documents them); never sent to the client except `NEXT_PUBLIC_*` (Supabase URL + anon key).
- **Input validation:** Zod schemas on every API input and server action; output encoding by React; CSP headers.
- **Webhooks:** Stripe signature verification + event-id idempotency table.
- **Rate limits:** AI endpoints (per tenant and per user), auth endpoints, public tools (per IP).
- **AI safety:** prompts use only stored facts; the model is told not to invent prices, dates, reviews or results; all customer-facing messages need human approval; prompt-injection resistance (user-entered text is treated as data, wrapped and delimited); refusal and fallback handling.
- **Audit:** sensitive actions (exports, deletions, plan changes, admin actions) go to `audit_log`.
- **Backups:** Supabase Pro daily backups (enabled at paid launch).

## 11. Privacy, GDPR and PECR

- **Roles:** DAYMAKER is the **controller** for account data and the **processor** for our customers' customer data. Customers accept a DPA in the terms. Sub-processors are listed (Supabase, Vercel, Stripe, Resend, Anthropic, Sentry).
- **Data minimisation:** we collect only name, contact details, postcode area (not full address) and job details. No special-category data.
- **Retention:** quotes and messages are kept while the account is active; lost/archived quotes are auto-purged after 24 months (configurable); account deletion purges within 30 days; backups age out on the provider's schedule.
- **Rights:** export and delete in Settings; a DSAR process documented in the privacy policy.
- **ICO registration:** pay the data protection fee before launch.
- **PECR (UK):** every message is tagged `service` or `marketing`.
  - Quote follow-ups about a quote the customer asked for are treated as **service** messages, provided they contain no promotion of other products. The UI warns if the user adds promotional content.
  - Review requests may be seen as marketing by the ICO if they promote the business [R: ICO enforcement approach]. **Default position:** treat review requests as **marketing-adjacent**. Only send them to customers who have bought (soft opt-in conditions met: details collected during a sale, the customer was given a chance to opt out, and each message offers an opt-out). DAYMAKER adds the opt-out line automatically.
  - Campaigns are **marketing**: only contacts with `consent` or a valid `soft_opt_in`; opt-out is honoured immediately and stored.
  - Note: the soft opt-in applies to individuals and sole traders, but the ICO guidance is under review after the Data (Use and Access) Act 2025 [V]. **Get a legal review before launching campaigns.**
- **Google review policy:** no incentives, no review gating (we don't filter happy vs unhappy customers before asking).

## 12. Product risks and mitigations
See MARKET_RESEARCH.md §9.1. Product-specific: capture friction (voice and paste capture), deep-link sends can't confirm delivery (we ask "Did you send it?" and log the honest status), and seasonality (pause plan, winter features).

## 13. MVP specification: scope summary

**In scope (paid launch, end of week 3–4):** F1–F17.
**Out of scope for MVP:** F18–F22 (Growth features ship in weeks 5–8 and Growth trialists get early access), team seats, integrations, direct social posting, telephony.

**Definition of done for MVP:**
1. A new user can sign up, onboard, capture a quote by voice or form, and send an AI-drafted follow-up via WhatsApp in under 5 minutes on a mobile phone.
2. The chase engine schedules the next follow-ups, and the Today list is correct across days (time-zone tests).
3. Won/lost tracking, review requests and the Money board work, with Potential and Won clearly separated.
4. Stripe test mode: subscribe, upgrade, downgrade, cancel, failed payment → gated access. All pass.
5. Data isolation tests pass (user A cannot read or write user B's data via the API or direct Supabase calls).
6. Export and delete account work.
7. Automated tests cover the critical flows (unit + integration + Playwright e2e on mobile and desktop viewports).
8. Error monitoring, rate limits and AI cost logging are live.
9. Legal pages, ICO fee and DPA are in place.
10. Deployment checklist completed (see ROADMAP.md).
