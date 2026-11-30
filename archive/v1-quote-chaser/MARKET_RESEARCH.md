# DAYMAKER — Market Research

**Research date:** 30 November 2026 · **Author:** Founding team (AI co-founder) · **Status:** v1, for founder approval

> **How to read the evidence.** Every claim is tagged:
> - **[V] Verified**: from a primary or official source (GOV.UK, ICO, Google, Meta, Stripe, a vendor's own pricing or help page).
> - **[R] Reported**: from a third party, a vendor blog, a survey run by a vendor, or a press summary. Useful as a signal, but it may be biased or out of date.
> - **[E] Estimate**: our own reasoning or calculation. Treat it as a hypothesis to test.
>
> All sources were accessed on 30 Nov 2026. Links are in §10. Many pricing pages change often; recheck them before quoting externally.

---

## 1. Executive summary

1. **Keep DAYMAKER, but narrow it hard.** "A growth companion for all service businesses" is too broad to win. The strongest opportunity we found is a **sales-and-reputation layer for UK owner-operated, quote-led trades**. It helps them win the quotes they already send, collect the reviews they already deserve, and turn finished jobs into marketing. It does not try to replace job-management software.
2. **The core pain is real and costly.** UK trades lose work to slow or absent follow-up. 34% of surveyed UK tradespeople say they've lost work by not answering the phone [R], and 41% of UK adults say a tradesperson has ghosted them after asking for a quote [R]. Contractor sources report close rates of 25–30%, rising to 50–65% with a structured follow-up process [R]. Even vendor figures cut in half leave a big gap.
3. **Incumbents leave a gap for micro-businesses.** Jobber's automated quote follow-ups need the Connect plan or higher [V], and Jobber raised its US prices sharply in 2026: Core $29→$49, Connect $99→$139 [R]. Tradify is £37–£44 per user per month in the UK [R]. Podium starts around $399/month on contracts [R]. AI-native players (Avoca at a $1bn valuation, UpSmith, Probook) target larger US firms [R]. **Nobody is building a lightweight, delightful, UK-first "win more of your quotes" tool for the 1–5 person firm that runs on WhatsApp and a notebook.**
4. **Beachhead segment: UK landscapers and garden-improvement trades (1–5 people).** Their quotes are large (patios, fencing, decking, turfing: often £1.5k–£15k [E]), their spring quote volume is high, they get ghosted often, and their before/after photos make the best social content of any trade. The backup segment, if interviews disagree, is painters and decorators.
5. **The key product insight:** follow-ups and review requests go out through the tradesperson's **own WhatsApp or SMS** via one-tap deep links, drafted by AI and approved by a human. That means no messaging cost, no WhatsApp Business API approval, messages that feel personal (they come from the owner's own number), and compliance with "AI never sends without approval".
6. **Proposed pricing:** Free (up to 5 open quotes), **Starter £19**, **Growth £39 (main plan)**, **Pro £79**, with a founding-member offer. Modelled gross margin is about 89% [E]. Monthly costs to launch are under £100.
7. **Main risks:** (a) users won't re-enter quotes they've already sent from another tool, so capture must take under 20 seconds (voice note, photo, forwarded email); (b) incumbents copy the feature; (c) sole traders are price-sensitive and their usage is seasonal; (d) PECR and GDPR rules on review requests and marketing messages.

**Recommendation:** go ahead with DAYMAKER, focused on **"Win the quotes you've already sent."** Validate it in week 1 with 20 landscaper interviews and a waitlist page, before building the full product.

---

## 2. Macro trends that matter (as of Nov 2026)

| Trend | Evidence | So what |
|---|---|---|
| Vertical AI for home services is hot | Avoca raised $125m at a $1bn valuation (Apr 2026); Probook raised $40m from a16z and Sequoia (Jun 2026); UpSmith raised a $10m Series A for "turning idle contractor databases into booked jobs"; Cactus raised a $7m seed [R] | Investors have validated the category, but every one of these targets US firms with 10–200 staff. The UK micro end is open. |
| Trades are adopting AI | Housecall Pro 2026: 48% of surveyed pros use AI (up from 40%). The most-cited benefit is "faster customer response and fewer lost leads" [R, vendor survey, n≈245] | Lead and quote follow-up is the AI use case trades already recognise. |
| Incumbent price rises | Jobber 2026 price changes of +34% to +69% on monthly plans [R]; Checkatrade members report all-in spend of £100–£300/month [R] | Price fatigue makes an affordable, transparent tool an opening. |
| Reviews matter more, and recency counts | BrightLocal 2026: 41% "always" read reviews (up from 29%); 74% only care about reviews from the last three months; 47% say fewer than 20 reviews isn't enough [R] | Small businesses need a **steady flow** of fresh reviews, not a one-off push. |
| AI is becoming a local discovery channel | BrightLocal 2026: use of AI tools for local recommendations rose from 6% to 45% [R] | Lots of fresh reviews and published work examples feed AI answers too. This is a selling point for us. |
| Phone avoidance | Checkatrade 2025: 49% of Gen Z feel uncomfortable on the phone [R] | Messaging-first follow-up (WhatsApp/SMS) fits how customers now prefer to talk. |
| UK regulation pressure on sole traders | MTD for Income Tax went live in April 2026 for incomes over £50k (about 780k–864k people), with the threshold falling to £30k in 2027 and £20k in 2028 [V] | A strong adjacent opportunity (#3), but crowded with heavyweights. Also a future integration or upsell hook. |
| Late payment | FreeAgent: 62.6% of SME invoices paid late; government estimate £11bn/yr; about 86 hours a year spent chasing [R] | A good adjacent feature: payment-chasing uses the same "chase engine" as quote follow-up. |

---

## 3. Fifteen opportunities investigated

Scoring is 1–10, and **higher is always better**. So *Competition 10 = little competition*, *Dev difficulty 10 = easiest to build*, and *CAC 10 = cheapest to acquire customers*. Scores are our judgement [E], based on the evidence in §4 and in COMPETITOR_ANALYSIS.md.

| # | Opportunity | Severity | Frequency | WTP | Demand | Competition | Dev ease | CAC | Recurring | Differentiation | Social | **Total /100** |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | **Quote follow-up + review + job-to-content co-pilot for UK quote-led trades (DAYMAKER)** | 8 | 8 | 7 | 7 | 6 | 8 | 7 | 8 | 7 | 9 | **75** |
| 14 | Voice note from a site visit → structured quote draft | 7 | 8 | 6 | 6 | 6 | 6 | 6 | 7 | 7 | 8 | **67** |
| 2 | AI receptionist / missed-call text-back for trades | 8 | 9 | 7 | 8 | 3 | 4 | 5 | 8 | 4 | 7 | **63** |
| 8 | AI estimating from photos and measurements | 7 | 8 | 6 | 6 | 6 | 2 | 6 | 7 | 7 | 8 | **63** |
| 3 | MTD for Income Tax companion for sole-trader trades | 7 | 5 | 8 | 9 | 3 | 4 | 6 | 9 | 5 | 6 | **62** |
| 4 | Invoice and late-payment chasing for UK micro-businesses | 7 | 7 | 6 | 7 | 4 | 8 | 5 | 7 | 4 | 6 | **61** |
| 6 | Job photos → social content for local services (standalone) | 5 | 6 | 4 | 6 | 4 | 8 | 7 | 6 | 5 | 9 | **60** |
| 9 | Cleaning-company operations (rounds, rota, recurring billing) | 6 | 9 | 6 | 6 | 3 | 4 | 6 | 9 | 4 | 6 | **59** |
| 11 | Dormant-customer reactivation ("database revival") for small trades | 6 | 4 | 6 | 6 | 6 | 7 | 6 | 6 | 6 | 6 | **59** |
| 7 | Small-landlord compliance under the Renters' Rights Act | 7 | 4 | 6 | 7 | 5 | 5 | 5 | 8 | 6 | 5 | **58** |
| 10 | Lead-platform ROI tracker (Checkatrade/Bark/MyBuilder spend vs jobs won) | 5 | 5 | 4 | 4 | 8 | 8 | 6 | 5 | 7 | 6 | **58** |
| 5 | Review generation and reply tool (standalone) | 6 | 6 | 5 | 6 | 3 | 9 | 6 | 6 | 3 | 6 | **56** |
| 12 | No-show reduction for mobile beauty and therapists | 6 | 8 | 4 | 6 | 2 | 6 | 6 | 7 | 3 | 7 | **55** |
| 15 | Google Business Profile / local SEO manager for micro-businesses | 5 | 5 | 5 | 6 | 3 | 7 | 5 | 7 | 3 | 5 | **51** |
| 13 | Freelancer proposals and client portal | 5 | 6 | 5 | 6 | 2 | 6 | 4 | 7 | 3 | 6 | **50** |

### Short notes on each (why it scored as it did)

1. **DAYMAKER wedge.** The pain is severe and frequent (every quote). Willingness to pay is tied to £ recovered. The MVP is buildable in weeks, and the before/after social content angle is the best of any idea. Competition is mostly bundled inside heavier FSM suites.
2. **AI receptionist.** The pain is real (34% lost work from missed calls [R]), but the market is flooded: Fasthosts, Moneypenny, PlumberAI, Tradesly, Smith.ai, and £30–£500/month price bands [R]. Telephony, latency and voice quality make it hard to build and costly to run. Hard to differentiate.
3. **MTD companion.** Mandatory demand [V], but HMRC-recognised software must go through the HMRC API onboarding process. Xero, QuickBooks, FreeAgent, Sage and free tools already compete. Regulatory liability is high.
4. **Invoice chasing.** A big, documented problem [R], but most accounting tools have automatic reminders. We should add it later as a DAYMAKER feature, not lead with it.
5. **Review tool (standalone).** Easy to build but commoditised (Podium, Birdeye, NiceJob, Trustindex, Jobber). Better as a feature.
6. **Job-to-content (standalone).** Highly shareable, but low willingness to pay on its own. Generic AI is "good enough" for many. Better as a feature.
7. **Landlord compliance.** The Renters' Rights Act phase 1 began on 1 May 2026, and a PRS database with mandatory registration is due from late 2026 [V/R]. Real, but episodic, and specialist landlord software and agents already serve it.
8. **AI estimating.** Customers would love it, but accuracy, liability and per-trade pricing data make it hard. Revisit as a Pro feature for one trade.
9. **Cleaning operations.** Squeegee (£16–£33) and others serve it well [R]. Low differentiation.
10. **Lead-platform ROI.** Clever and uncontested, but narrow. It's a great **free tool** and content hook ("Is Checkatrade worth it for you?"). Fold it into DAYMAKER analytics.
11. **Database revival.** UpSmith proves the value for US firms [R]. For UK micro firms, the database is small. It becomes a DAYMAKER feature ("Spring check-in campaign").
12. **Beauty no-shows.** Fresha and Booksy dominate, and free tiers kill willingness to pay.
13. **Freelancer proposals.** Very crowded (HoneyBook, Bonsai, Dubsado, Notion templates).
14. **Voice → quote draft.** Strong and differentiating. **Adopted as DAYMAKER's capture method**: the owner talks for 20 seconds in the van and DAYMAKER creates the enquiry, quote value and follow-up plan.
15. **GBP/local SEO.** Agency-heavy, and the API needs approval [V]. A feature at best.

---

## 4. Market demand evidence (DAYMAKER wedge)

| Signal | Source | Tag |
|---|---|---|
| 34% of UK tradespeople have lost work by not answering the phone; 60% struggle to take calls on site | Fix Radio survey (n>220), quoted by a vendor | R |
| Plumbers potentially lose about £500/week (~£26k/yr) from missed calls | Everreach survey (n>250), Apr 2024 | R |
| 41% of UK adults have been ghosted by a tradesperson after asking for a quote | HomeServe survey | R |
| Average contractor close rate 25–30%; 50–65% with structured follow-up | DripJobs | R (vendor) |
| ServiceTitan users of follow-up recover 15–20% of unsold estimates | Pipeline On citing ServiceTitan | R (vendor) |
| Multi-touch follow-up had an 89.9% response rate vs 8.6% for single-message campaigns (132k HVAC campaigns) | Hatch, via Pipeline On | R (vendor) |
| 66% of home-service businesses say lead follow-up and conversion is a major challenge | CallRail 2026 | R (vendor survey) |
| Jobber's own forum has threads such as "Why do clients disappear after asking for a quote?" and "What do solo handyman businesses use to automate quote follow-ups?" | Jobber Community | V (primary forum) |
| Jobber sells quote follow-ups (Connect plan and up) as a core automation | Jobber Help Center | V |
| Avoca's "Unsold Estimate Recovery" is a headline feature of a $1bn company | Avoca docs; funding coverage | V/R |
| 97% of consumers read reviews for local businesses; 74% only care about the last three months | BrightLocal 2026 | R |
| 48% of US home-service pros use AI; top benefit: faster response, fewer lost leads | Housecall Pro 2026 | R (vendor) |

**Market size (UK, bottom-up) [E]:**
- UK private-sector businesses: 5.7m at the start of 2025. Construction is the largest sector, with about 885k businesses [V/R].
- UK landscaping-services businesses: about 21k–24k (IBISWorld, 2025) [R]. Around 158k people work as gardeners and landscapers (ONS via a market report) [R].
- **Beachhead SAM:** about 20k landscaping firms plus about 30k sole-trader garden-improvement operators ≈ **50k** [E]. Wider quote-led trades (painters, decorators, roofers, fencers, builders, kitchen and bathroom fitters, driveway installers) are likely **500k+** [E].
- 1,000 customers at £33 ARPU = **£396k ARR**, which is about 2% of the beachhead SAM. That's an ambitious but realistic target.

**Evidence gaps we must close in week 1:** (a) UK-specific quote-to-win rates for landscapers; (b) what share of quotes go unanswered; (c) the average number of quotes per month (in season and out); (d) willingness to pay. See ROADMAP.md, week 1 interview script.

---

## 5. The five strongest opportunities

### 5.1 DAYMAKER: "Win the quotes you've already sent" (score 75)
- **Who buys:** owner-operators of UK landscaping and garden-improvement businesses (1–5 people). They send 10–60 quotes a month in season and run the business from their phone.
- **Problem:** customers go quiet after a quote. The owner is on the tools all day, forgets to chase, feels awkward chasing, and has no system. Reviews and social posts don't happen either.
- **Why existing tools fall short:** FSM suites (Jobber, Tradify, Powered Now) are built around scheduling and invoicing. Follow-up is a gated setting on a pricier plan, and the messages are templated and impersonal. Many micro firms don't use an FSM at all. Review tools are priced for multi-location businesses.
- **What customers pay now:** £0 (a notebook and WhatsApp), Tradify £37+/user, Jobber Connect at roughly $119–$139 (US prices; UK prices differ), Checkatrade £30–£300/month for leads, agencies £300–£1,000+/month [R].
- **What we could charge:** £19–£79/month; the main plan is £39 [E]. One recovered £2,000 patio job pays for more than four years of Growth.
- **MVP time:** 3–4 weeks for the core loop (capture → chase queue → approve and send → mark won/lost → review request) [E].
- **First 100 customers:** founder-led YouTube and Shorts, landscaping Facebook groups, local trade merchants, and a free "quote follow-up message generator" tool. See MARKETING_PLAN.md.
- **What could kill it:** capture friction; seasonality churn in Nov–Jan; Jobber/Tradify making follow-up free and AI-powered; owners being sceptical of AI writing in their voice.

### 5.2 Voice site-visit → quote draft (score 67)
- Buyers: the same people. Problem: writing quotes in the evening ("quote night"). Existing options: generic dictation, or FSM quote builders that need typing. Price: a £10–£20 add-on. MVP: 2 weeks (speech-to-text + structured extraction). Risks: accuracy of quantities and prices.
- **Decision: merged into DAYMAKER** as the capture method and a Growth-tier feature ("Talk your quote").

### 5.3 AI receptionist / missed-call text-back (score 63)
- Buyers: emergency-led trades (plumbers, electricians, locksmiths). They pay £30–£500/month [R]. MVP: 4–6 weeks plus telephony. Risks: commoditised, high running cost, voice errors.
- **Decision: not a lead product.** Possible later as a lightweight "missed-call text-back" via Twilio (about $0.056 per SMS segment [V]).

### 5.4 AI estimating from photos (score 63)
- Buyers: landscapers, painters, roofers. Strong "wow", but per-region material and labour pricing is hard and errors are costly. **Decision: research for v2** (e.g. "patio area from photo + your price per m²").

### 5.5 MTD for Income Tax companion (score 62)
- Buyers: sole traders over £50k (from Apr 2026) and over £30k (from Apr 2027) [V]. They pay £10–£30/month for bookkeeping software [E]. MVP: 3+ months plus HMRC API onboarding. Risks: heavyweight competition and liability.
- **Decision: don't build. Partner instead.** Later, DAYMAKER could export won-job income to FreeAgent, Xero or QuickBooks.

---

## 6. Recommended opportunity

**DAYMAKER, a sales-and-reputation co-pilot for UK landscapers and garden-improvement trades.**

> *"Every quote chased. Every happy customer asked for a review. Every finished job turned into your next customer."*

### Why this beats the alternatives
1. **It sells measurable money, not "AI".** The dashboard shows £ in open quotes, £ won after a DAYMAKER follow-up, and reviews gained. We can show ROI clearly ("Won after follow-up: £6,450 this season") while keeping *potential* revenue separate from *actual* revenue.
2. **It's cheap to build and run.** No telephony, no payment-processing liability, no HMRC accreditation. Messages go via the owner's own WhatsApp or SMS deep links, so we pay nothing per message.
3. **It's complementary, not a rip-and-replace.** It works alongside Tradify or Jobber, or alongside nothing. That lowers switching cost, which is a big barrier in FSM.
4. **It's built for social growth.** Before/after landscaping transformations are some of the most-watched home-improvement content on Shorts, TikTok and Reels [E]. Our customers' content markets them, and DAYMAKER markets itself through their content.
5. **It gets more valuable with use.** It learns each owner's tone of voice, the best chase timing, and seasonal patterns. It also builds a "job library" of before/after photos that powers content and a public portfolio page.
6. **The beachhead extends naturally.** The same product serves painters, fencers, driveway installers and roofers with trade-specific templates.

### Why *not* the original broad positioning
"Growth companion for all independent service businesses" spreads us across recurring-round businesses (cleaners, window cleaners), which already have good, cheap, sticky tools (Squeegee), and emergency trades, whose pain is the phone, not the quote. Those segments can come later.

### Name
"DAYMAKER" works: it's warm, memorable and on-brand ("make someone's day"). Other companies use the name in **unrelated** categories, including a recognition-software brand from BI Worldwide, an Oslo employee-cake startup and a corporate-giving platform [R]. **Action:** check the UK IPO trademark register (classes 9, 35, 42) and domain availability (e.g. daymaker.app, getdaymaker.co.uk) before spending on branding. Fallbacks: *Chaser*, *Quotewise*, *Nudge & Co*.

---

## 7. Proposed product features (summary; full detail in PRODUCT_SPEC.md)

**MVP (launch):** 20-second capture (voice, form, photo of quote, forwarded email) · Chase Queue with AI-drafted, personalised follow-ups sent via own WhatsApp/SMS/email · won/lost tracking with reasons · review requests after won jobs · simple customer list · "Money board" dashboard (open £, won £, chase-assisted £) · Stripe subscriptions · daily morning email digest.

**Growth tier (weeks 5–8):** Job → content studio (Instagram, Facebook, Shorts/TikTok script, before/after caption) · marketing calendar · seasonal campaigns ("spring garden check-in") to opted-in past customers only · insights.

**Later:** public "work portfolio" page per business (SEO and referral engine) · team seats · Google Business Profile reply drafting · payment chasing · integrations (Tradify/Jobber import, Xero/FreeAgent export) · missed-call text-back.

---

## 8. Suggested pricing (detail and rationale in FINANCIAL_MODEL.md)

| Plan | Price | For | Includes |
|---|---|---|---|
| Free | £0 | Trying it out | 5 open quotes, AI follow-up drafts, 3 review requests per month |
| **Starter** | **£19/mo** | Solo, low volume | Unlimited quotes, follow-up drafts (150 AI actions/mo), review requests, digest |
| **Growth** ⭐ | **£39/mo** | Most owner-operators | Everything in Starter + content studio, campaigns, insights, talk-your-quote, 600 AI actions/mo |
| **Pro** | **£79/mo** | Small teams | Everything in Growth + 5 seats, portfolio page, custom domain email sending, 2,000 AI actions/mo, priority support |

Founding offer: the first 100 customers get **Growth for £24/mo, locked for life**, in exchange for feedback calls. Annual billing gets 2 months free. Comparison points: Tradify £37–£44/user [R]; Squeegee £16–£33 [R]; Checkatrade from £30 + VAT with no leads [V]; AI receptionists £30–£100 entry [R]. These are **hypotheses**. We'll test them with Van Westendorp questions in interviews and a fake-door price test on the waitlist page.

---

## 9. Startup costs, first 100 customers, 30-day roadmap, YouTube, risks

These sections are in their own documents:
- Startup costs and financial scenarios: **FINANCIAL_MODEL.md**
- First 100 customers, social strategy and growth engine: **MARKETING_PLAN.md**
- 30-day launch roadmap: **ROADMAP.md**
- YouTube strategy and 30-day calendar: **CONTENT_CALENDAR.md**
- Risks: **§9.1 below** and PRODUCT_SPEC.md §12

### 9.1 Major commercial and technical risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Capture friction: owners won't log quotes | High | Critical | Voice-note capture, photo/PDF upload, forward-to-inbox email address, CSV import. Measure time-to-capture and aim for under 20 seconds. |
| Incumbents (Jobber, Tradify) ship AI follow-up | Medium-High | High | Stay complementary (work alongside them, import from them). Compete on tone, delight, WhatsApp-native sending, UK focus and price. Move fast on content and community. |
| Low willingness to pay / price sensitivity | Medium | High | Lead with £ recovered, keep a free tier, test prices before building. |
| Seasonal churn (Nov–Feb) | High | Medium | Annual plans with 2 months free, a "pause" plan at £5/mo, winter campaigns (bookings for spring), content features that matter all year. |
| PECR/GDPR breach through customer marketing | Medium | High | Product separates service messages from marketing, records consent and soft opt-in basis per contact, adds an opt-out line to marketing, and requires human approval for every send. DPA for customers; we act as processor. |
| WhatsApp policy changes | Low | Medium | We use public click-to-chat links (`wa.me`), not the API. SMS and email are fallbacks. |
| AI writes something wrong or inappropriate | Medium | Medium | Human approval on every message; structured prompts using only stored facts; refusal and fallback handling; no fabricated testimonials or results (enforced in prompts and the UI). |
| Founder bandwidth (building, content and sales at once) | High | High | Daily content system with batching; narrow MVP scope; reuse code, not features. |
| AI API cost spikes | Low | Medium | Per-plan AI action quotas, caching, cost dashboard per tenant. |
| Name or trademark conflict | Low-Medium | Medium | IPO and domain checks before branding spend. |

---

## 10. Sources (accessed 30 Nov 2026)

**Competitors and pricing**
- Jobber pricing (G2): https://www.g2.com/products/jobber/pricing · PricingSaaS change logs: https://pricingsaas.com/companies/jobber/diffs/2026Q2 , https://pricingsaas.com/companies/jobber/diffs/2026W15 , https://pricingsaas.com/companies/jobber/diffs/2026W19 · Jobber pricing page: https://getjobber.com/pricing-plans/
- Jobber automations / quote follow-ups: https://help.getjobber.com/en/articles/automations/ · Jobber community threads: https://community.getjobber.com/discussions/operations-forum/why-do-clients-disappear-after-asking-for-a-quote/14304 , https://community.getjobber.com/discussions/service-based-skilled-trades/what-do-solo-handyman-businesses-use-to-automate-quote-follow-ups-and-track-mate/14373
- Tradify UK pricing summaries: https://www.kaeltripton.com/tradify-pricing-uk/ , https://www.capterra.co.uk/software/152413/tradify , https://whito.co.uk/trades/job-management-software-uk-trades-cost/
- Squeegee: https://softwarefinder.com/field-service/squeegee , https://whito.co.uk/window-cleaners/tools/best-software-for-uk-window-cleaners/
- Podium pricing and complaints: https://pabau.com/blog/podium-pricing/ , https://www.g2.com/products/podium/reviews , https://www.capterra.com/p/164285/Podium/pricing/
- ServiceM8 / Fergus / Housecall Pro: https://www.getapp.co.uk/compare/9983/105833/servicem8/vs/fergus , https://www.capterra.co.uk/software/140363/housecall-pro
- TradeSender, Powered Now (landscaping): https://www.softwareadvice.com.au/software/696394/TradeSender , https://powerednow.com/landscaping-business-software-app
- Checkatrade costs: https://www.checkatrade.com/blog/trade/start-business/does-checkatrade-cost-money/ , https://whito.co.uk/trades/checkatrade-cost-uk/
- AI receptionists UK: https://www.fasthosts.co.uk/blog/how-much-does-an-ai-receptionist-cost/ , https://www.capterra.co.uk/software/1087004/Tradesly , https://www.capterra.co.uk/software/1237140/PlumberAI
- AI social tools for local business: https://socialbu.com/blog/best-social-media-scheduling-tools-for-local-businesses , https://www.g2.com/sellers/presly , https://www.postplanner.com/pricing
- Avoca: https://docs.avoca.ai/capabilities-matrix , https://dealroom.co/news/127930-avoca-raises-125m-at-1b-valuation-to-bring-ai-to-service-businesses
- Probook: https://fortune.com/2026/06/23/exclusive-this-startup-wants-to-be-the-ai-brain-for-home-services-and-it-just-raised-40-million-from-sequoia-and-a16z/ · UpSmith: https://dealroom.co/news/159994-upsmith-raises-10m-to-turn-idle-contractor-databases-into-booked-jobs · Topline Pro: https://northzone.com/2025/08/14/our-investment-in-topline-pro-vertical-ai-for-capturing-the-long-tail-of-smes/ · Cactus: https://www.webull.com/news/13805018715145216

**Demand and behaviour**
- Missed calls: https://www.hvpmag.co.uk/Missed-calls-cost-plumbers-over-amppound25000-a-year-according-to-survey , https://www.arthuronline.co.uk/blog/property-news/contractors-make-missed-calls-and-missed-opportunities-a-thing-of-the-past , https://callout-ai.pages.dev/blog/cost-of-missed-calls
- Ghosting: https://www.homeserve.co.uk/knowledge-hub/home-maintenance-advice/how-to-avoid-being-ghosted-by-a-tradesperson/
- Gen Z phone discomfort: https://www.checkatrade.com/blog/news/gen-z-telephobes/
- Follow-up and conversion benchmarks: https://pipelineon.com/blog/why-leads-not-converting/ , https://dripjobs.com/blog/how-to-follow-up-with-leads , https://callrail.com/blog/home-services-marketing-statistics , https://www.housecallpro.com/resources/how-to-follow-up-on-quote
- AI adoption: https://www.housecallpro.com/resources/ebooks/the-ai-advantage-2026/ , https://www.pmmag.com/articles/106575-70-of-home-service-professionals-now-use-ai-to-cut-admin-work-not-field-jobs-housecall-pro-report-finds
- Reviews: https://www.brightlocal.com/research/local-consumer-review-survey/ , https://www.pinmeto.com/news/brightlocal-local-consumer-review-survey-2026/
- Late payment: https://www.freeagent.com/blog/late-payments-2025/ , https://www.xero.com/uk/guides/uk-smb-payment-speed-trends/ , https://www.cityam.com/late-payments-costing-uk-economy-11bn-as-smes-struggle-to-invest/
- Business population: https://www.gov.uk/government/statistics/business-population-estimates-2025/business-population-estimates-for-the-uk-and-regions-2025-statistical-release , https://www.money.co.uk/business/business-statistics
- Landscaping: https://www.ibisworld.com/united-kingdom/number-of-businesses/landscaping-services/4295 , https://www.bgateway.com/assets/market-reports/Market-Report-Gardening-2025.pdf
- Cleaning sector data gap: https://www.sussex.ac.uk/research/documents/cleaners-briefing.pdf

**Regulation and platforms**
- MTD for Income Tax: https://www.gov.uk/government/news/act-now-864000-sole-traders-and-landlords-face-new-tax-rules-in-two-months , https://www.gov.uk/government/news/one-year-until-making-tax-digital-for-income-tax-launches
- Renters' Rights Act: https://assets.publishing.service.gov.uk/media/6915beb8bc34c86ce4e6e730/Implementing_Renters_Rights_Act_2025_-_roadmap.pdf , https://www.which.co.uk/news/article/key-dates-confirmed-for-renters-rights-act-reforms-aYmEN6Z3S3w6
- ICO / PECR: https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-direct-marketing-using-electronic-mail/how-do-we-comply-with-the-pecr-electronic-mail-marketing-rules/ , https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/electronic-and-telephone-marketing/electronic-mail-marketing/
- YouTube Data API quotas: https://developers.google.com/youtube/v3/determine_quota_cost , https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits , https://developers.google.com/youtube/v3/docs/videos/insert
- Google Business Profile API: https://developers.google.com/my-business/content/faq , https://developers.google.com/my-business/content/latest-updates
- WhatsApp Business Platform pricing: https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing
- Twilio UK SMS: https://www.twilio.com/en-us/sms/pricing/gb
- Stripe UK: https://stripe.com/gb/pricing
- Supabase: https://supabase.com/pricing · Vercel/Resend (third-party summary): https://greg-rg-git.github.io/stackdata-store/blog/dev-tools-pricing-comparison-2026/
- SMB SaaS churn benchmarks: https://crv.com/content/saas-churn-rate , https://www.lennysnewsletter.com/p/monthly-churn-benchmarks
- Name check: https://www.softwaresuggest.com/daymaker , https://www.cbinsights.com/company/communigift , https://startup-map.cologne/companies/daymaker
