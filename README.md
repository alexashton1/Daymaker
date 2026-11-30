# DAYMAKER ☀️

> **Snap a before and an after. Get a page that wins customers.**
> A free "proof of work" page for small service businesses: before/after jobs, an auto-made video for Reels/TikTok, real reviews and a quote button. Free pages carry a small "Made with DAYMAKER" badge, which is how the product spreads.

**Status (30 Nov 2026):** Stage 0 MVP built and tested locally. Not deployed yet. See [STRATEGY.md](STRATEGY.md) for the plan and [OUTREACH.md](OUTREACH.md) for how to get the first 30 users.

## What works today
| Area | What it does |
|---|---|
| Sign in | Email + 6-digit code (no passwords) |
| Setup | Business name, page address, services, area, WhatsApp/phone, Instagram, Google review link, page colour |
| Add a job | Before + after photos (resized on the phone before upload), title chips, area, notes, **"Write it for me"** caption (Claude looks at the photos; falls back to a template with no API key), customer-consent checkbox |
| Public page | `/your-name`: header, rating, Get a quote + WhatsApp buttons, drag-to-compare before/after, more work, reviews, quote form, badge, SEO metadata + LocalBusiness schema |
| Video | 8-second 9:16 before/after video made in the browser (no server cost), download or share straight to Instagram/TikTok on phones |
| Reviews | One-time review links sent by WhatsApp/text, star rating form, then a nudge to also post on Google. Owners can hide reviews |
| Quote requests | Form on the public page (honeypot + rate limits) → owner dashboard |
| Dashboard | Page views and quote taps (7 days), copy link, jobs, quote requests, reviews |
| Free tool | `/tools/before-after-video`: no sign-up video maker (photos never leave the phone) |
| Settings | Edit details, download all data (JSON), delete account and everything in it |
| Admin | `/admin` for emails in `ADMIN_EMAILS`: totals, weekly numbers, newest pages |
| Legal | Privacy and terms pages (fill in the operator name before launch) |

Not built yet (by design, see STRATEGY.md stages): Pro plan payments (Stripe), custom domains, email notifications for new quote requests, automatic review reminders.

## Tech
Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Supabase (Postgres with row-level security, Auth, Storage) · Claude API (captions) · Vercel (hosting).

Security model: every table has row-level security. Owners can only read and change their own business's rows and photo folder. The public can read pages, and can only write through three narrow database functions (submit a quote, submit a review with a valid one-time link, count a page event). This is covered by automated tests in `tests/security.test.ts`.

## Run it on your computer
You need Node.js 22+ and Docker Desktop.

```bash
npm install
npm run db:start          # starts a local Supabase (database, login, storage, test inbox)
cp .env.example .env.local   # then paste the URL and keys that db:start printed
npm run dev               # http://localhost:3000
```
- Sign-in emails go to the local test inbox at http://127.0.0.1:54324 (nothing is really sent).
- Add `ANTHROPIC_API_KEY` to `.env.local` for AI captions. Without it you get a template caption.
- To open `/admin`, put your email in `ADMIN_EMAILS`.

## Tests
```bash
npm test             # unit tests + data-isolation tests (needs `npm run db:start`)
npm run test:e2e     # full browser journey on mobile and desktop (sign up → job → review → quote → export → delete)
npm run lint && npx tsc --noEmit
```

## Go live (about an hour, roughly £16/month to start)
1. **Supabase** (free to start): create a project at https://supabase.com (region: London). Then:
   - Link and push the database: `npx supabase link --project-ref <your-ref>` then `npx supabase db push`.
   - Authentication → URL Configuration: Site URL = your domain; add `https://yourdomain/**` to Redirect URLs.
   - Authentication → Email Templates → "Magic link" and "Confirm signup": paste `supabase/templates/sign-in-code.html` (it shows the 6-digit code).
   - Authentication → SMTP: connect a sender (e.g. Resend, free tier) so sign-in emails don't hit Supabase's low default limit.
   - Upgrade to Pro (~$25/month) before real customers rely on it (daily backups, no pausing).
2. **Vercel**: import the GitHub repo, add the variables from `.env.example` (production values from Supabase → Project Settings → API Keys), deploy. Commercial use needs the Pro plan (~$20/month).
3. **Domain**: buy one (check the name is free on the UK IPO trademark register first), add it in Vercel, set `NEXT_PUBLIC_SITE_URL`.
4. **Anthropic** (optional): create a key at https://console.anthropic.com, set a monthly spend limit, add `ANTHROPIC_API_KEY`.
5. **Before inviting anyone**: fill in `[OPERATOR NAME AND ADDRESS]` in `src/app/privacy/page.tsx`, set `NEXT_PUBLIC_SUPPORT_EMAIL`, and pay the ICO data protection fee.

## Launch checklist
- [ ] `npm test`, `npm run test:e2e`, lint and type-check all pass
- [ ] Migrations pushed to the production database
- [ ] Sign-in email arrives within a minute (real inbox, not spam)
- [ ] Upload a job from a real phone (iPhone and Android), make and share a video
- [ ] Review link works from WhatsApp on another phone
- [ ] Privacy page has the operator name; support email works
- [ ] Anthropic spend limit set (if used)

## Documents
| Doc | What's in it |
|---|---|
| [STRATEGY.md](STRATEGY.md) | The plan: decision, product, growth stages, money, risks |
| [OUTREACH.md](OUTREACH.md) | Stage 0 kit: where to find the first 30 owners, what to send, how to onboard them |
| [CHANGELOG.md](CHANGELOG.md) | History of changes |
| [archive/v1-quote-chaser/](archive/v1-quote-chaser/) | The first plan and its research (kept for reference) |
