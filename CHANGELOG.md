# Changelog

## [0.4.0] - 2026-12-01
### Added
- Email alerts to owners for new quote requests and reviews, with an on/off setting.
- Weekly Monday summary email (Vercel Cron, protected by `CRON_SECRET`).
- Pro plan billing with Stripe: checkout, customer portal, a verified and idempotent webhook, and a pricing page.
- Getting-started checklist on the dashboard; editing a job's title, area and caption.
- Admin tool to hand a page over to its owner's email.
- Web app manifest and icons.
- CONTENT_PLAN.md (14 days of videos) and MORNING.md (today's action plan).
- Tests for emails, billing, the weekly summary, page handover and billing-field security (40 total), plus the extended browser journey.
### Security
- The business for a review email comes from the review link in the database, never from the submitted form.

## [0.3.0] - 2026-11-30
### Added
- Stage 0 MVP: email-code sign-in, business setup, add a job with before/after photos, AI captions (Claude, with a template fallback), public pages with a drag-to-compare slider, reviews and a quote form, an in-browser 8-second video maker, one-time review links, a dashboard with page stats, data export, account deletion, admin page, free before/after video tool, landing page, privacy and terms pages.
- Supabase schema with row-level security on every table, storage rules, and narrow public functions.
- Tests: unit tests, data-isolation security tests and a full Playwright journey on mobile and desktop.
- OUTREACH.md: the kit for finding and onboarding the first 30 business owners.

## [0.2.0] - 2026-11-30
### Changed
- Direction changed to a free before/after "proof of work" page for small service businesses, which spreads through a badge on free pages. See STRATEGY.md.
- Archived the v1 quote-chaser documents in `archive/v1-quote-chaser/`.

## [0.1.0] - 2026-11-30
### Added
- Phase 1 market research: 15 opportunities scored, top 5 shortlisted, DAYMAKER narrowed to a quote follow-up, review and content co-pilot for UK landscapers.
- Competitor analysis, product specification with MVP scope, financial model, 30-day roadmap, marketing plan, and a 30-day content calendar.
- `.env.example` listing the planned integrations.
