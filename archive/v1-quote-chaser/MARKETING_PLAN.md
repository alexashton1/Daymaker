# DAYMAKER — Marketing & Growth Plan

**Date:** 30 Nov 2026 · Principle: **no paid ads until we have evidence** (≥ 50 paying customers, churn < 6%, LTV:CAC ≥ 3).

---

## 1. Positioning
- **For** UK landscapers and garden-improvement trades (1–5 people)
- **who** lose good jobs because quotes go quiet and there's no time to chase,
- **DAYMAKER is** a friendly AI assistant that
- **chases every quote in your own words from your own WhatsApp, asks happy customers for reviews, and turns finished jobs into posts.**
- **Unlike** job-management suites, it takes five minutes to set up and works alongside whatever you already use.

**Tagline options:** "Win the quotes you've already sent." · "Make their day. Win the job." · "The chasing's done. Go enjoy your evening."

## 2. First 100 customers

| Channel | Tactic | Expected customers (first 100) | Cost |
|---|---|---|---|
| **Founder-led content** (YouTube, Shorts, Reels, TikTok) | Daily build-in-public + trade business tips (see §4 and CONTENT_CALENDAR.md) | 25–35 | Time |
| **Landscaping Facebook groups & forums** | Be useful first: answer questions, share the free follow-up writer (only where group rules allow); one-off value posts like "the message that got 6 ghosted quotes to reply" | 15–25 | Time |
| **Direct outreach to local landscapers** | Instagram/Facebook DMs to businesses that post their work: "Loved the porcelain patio. I'm building a free tool for chasing quotes; can I get your opinion?" (Personal, one-to-one, not bulk) | 10–15 | Time |
| **Free tools** (follow-up writer, quote-leak calculator) | SEO + share in groups; "Save this message to DAYMAKER" CTA | 10–15 | ~£0 |
| **Trade merchants & suppliers** | Ask local landscape/builders' merchants (independent yards) to put a QR flyer on the counter; offer a 10-minute "win more quotes" talk at trade mornings | 5–10 | £50–£150 print/merch |
| **Referrals** | Give a month, get a month; "job done" shareable card | 5–10 | Discounts |
| **Communities & partners** | Landscaping/trade podcasts and YouTubers (guest spots); trade associations (see §6) | 5–10 | Time |

**Sales motion:** product-led (free tier + 14-day Growth trial), plus an optional founder "set-up call" (15 min) for the first 100. It converts better and generates insight.

## 3. Acquisition funnel and metrics

| Stage | Metric | Target (month 1) | Tool |
|---|---|---|---|
| Awareness | Video views, impressions | 50k views across platforms | Platform analytics |
| Visit | Website visits | 2,000 | Plausible/PostHog |
| Lead | Waitlist / free-tool uses | 300 | Supabase + analytics |
| Demo | Set-up calls booked | 30 | Cal.com (free) |
| Registration | Signups | 120 | Supabase |
| **Activation** | ≥ 3 quotes + ≥ 1 follow-up sent in 48h | ≥ 40% of signups | Events |
| Paid conversion | Trial → paid | ≥ 15% of signups | Stripe |
| Retention | Month-2 logo retention | ≥ 90% | Cohorts |
| Referral | % signups via referral | ≥ 10% by month 3 | Referral codes |

All events are tracked with a single `track()` helper and stored without third-party cookies.

## 4. Organic social media machine

### 4.1 Content identity
- **Show name / series brand:** "**The Van Office**". The founder builds a business tool for people who run their business from a van, and shares honest tips that help trades win more work.
- **Tone:** curious, practical, a bit cheeky, never preachy. We **show** rather than claim.
- **Four content pillars:**
  1. **Win More Work (40%):** quote follow-up, pricing, reviews, first impressions. Useful whether or not they ever use DAYMAKER.
  2. **Build in Public (25%):** honest startup progress: numbers, mistakes, design decisions, customer interviews (with permission).
  3. **Experiments (20%):** "I tested 5 follow-up messages on real quotes", "Can AI write a quote better than me?", "I let AI run my social media for a week".
  4. **Trade Stories (15%):** interviews and day-in-the-life with real business owners (with consent). Before/after transformations.
- **Rules:** no fake claims, no invented stories, no fake results. Statistics on screen show their source. Thumbnail promises are delivered in the video.

### 4.2 Platform priorities
| Platform | Format | Cadence | Purpose |
|---|---|---|---|
| YouTube long-form | 6–12 min | 1/week to start (Sun) → 2/week from month 2 | Search, trust, depth |
| YouTube Shorts | 30–60s | Daily | Reach, subscribers |
| Instagram Reels | Same as Shorts (reformatted captions) | Daily | Trades are very active here |
| TikTok | Same | Daily | Reach |
| Facebook (page + Reels) | Reels + group value posts | Daily Reels; 2–3 group posts/week | **Where UK trades actually gather** |
| LinkedIn | Founder build-in-public text + clips | 3/week | Partners, investors, suppliers |

> **Note on "daily YouTube":** we publish a **Short every day** and **one long video per week** in month 1. Daily long-form isn't sustainable for a solo founder who's also building the product, and quality would drop. Batching makes this realistic: film 7 Shorts in a 2-hour session twice a week.

### 4.3 Hook formulas (first 1–2 seconds)
- "This message got a ghosted £4,000 quote to reply in 11 minutes." (only when true)
- "Stop saying 'just checking in'."
- "You're not bad at sales. You just never follow up."
- "Here's what customers think when you don't chase your quote."
- "I asked 20 landscapers one question…"
- "Your quote isn't too expensive. It's too forgettable."

### 4.4 Production system (batch workflow)
1. **Monday, 30 min:** pick 7 topics from the idea bank (CONTENT_CALENDAR.md) → generate hooks and scripts with the content prompt (§4.5).
2. **Tuesday, 2h:** film 7 Shorts (phone + lapel mic; 3 locations: desk, van/outdoors, screen recording).
3. **Wednesday, 2h:** edit in CapCut (template: captions, brand colours, end card).
4. **Thursday:** schedule natively (YouTube Studio, Meta Business Suite, TikTok scheduler: all free).
5. **Saturday, 3h:** film and edit the weekly long video.
6. **Daily, 15 min:** reply to every comment (the comments are the market research).
7. Status board: **IDEA → SCRIPT → READY → SCHEDULED → PUBLISHED** (CONTENT_CALENDAR.md; later in-app).

### 4.5 Reusable content prompt (topic in → full pack out)
Used by the founder now, and later built into DAYMAKER's own studio:

```
You are the scriptwriter for "The Van Office", a UK channel by the founder of DAYMAKER,
an app that helps landscapers and trades win more of the quotes they send.
Audience: UK tradespeople, 25–55, busy, sceptical of "marketing" and "AI hype".
Voice: warm, direct, practical, a bit cheeky. UK English. No jargon. Never invent
statistics, stories, customers or results; if a fact needs a source, mark [SOURCE NEEDED].

TOPIC: {topic}
REAL MATERIAL I HAVE: {notes, footage, numbers, screenshots}

Return:
1. Five alternative hooks (≤ 12 words, first 2 seconds)
2. A title (≤ 60 chars, curiosity + clarity, no clickbait the video doesn't pay off)
3. A full script with timestamps (Short: 35–55s; Long: 6–10 min with chapters)
4. Shot list (A-roll, B-roll, screen recordings)
5. On-screen text per beat
6. Thumbnail text (≤ 4 words) + concept (long-form only)
7. Description (first 2 lines matter) + 8–12 search keywords
8. Captions for Instagram, TikTok, Facebook, LinkedIn (platform-native)
9. One clear call to action (soft: free tool or follow; hard only once a week)
```

### 4.6 Publishing automation (verified constraints)
- **YouTube Data API:** `videos.insert` costs 100 quota units per call; default projects get about 100 uploads/day plus 10,000 units for other calls [V]. Videos uploaded from **unverified API projects created after 28 Jul 2020 are locked to private** until the project passes a compliance audit [V; a third-party report claims a Nov 2026 change, which is unconfirmed]. **Decision:** publish manually through YouTube Studio's free scheduler for now. Build an "export pack" (video file + title + description + tags + thumbnail) in our content board, and apply for the audit only if volume justifies it.
- **Meta (Instagram/Facebook):** the Graph API content publishing needs app review and a business account. Use Meta Business Suite's scheduler (free) for now.
- **TikTok:** use the native scheduler. The Content Posting API needs approval.
- **Rule:** the content board marks an item PUBLISHED only when we have the live URL. We never mark something published that hasn't been.

## 5. Growth engine (product-led)

1. **Referral programme:** give a month, get a month (Growth). A personal link shown after every "won" celebration ("Know another landscaper who hates chasing?").
2. **Product-embedded virality:**
   - **"Job done" card:** a branded before/after image with the business's review link and a subtle "Made with DAYMAKER" footer (removable on Pro). Customers share it with neighbours.
   - **Portfolio page** (`daymaker.app/b/business-name`): public reviews + before/afters + a "Request a quote" form. It ranks for "[town] landscaper" and the footer links to us.
   - **Review request landing page** (optional short link): "Thanks for choosing Dan's Landscapes" with a footer credit.
3. **Testimonials and case studies:** only real, permissioned, with real numbers from the user's own dashboard ("£6,450 won after follow-ups since March"). Format: 60-second video + written case study + LinkedIn post.
4. **Free tools (SEO + lead magnet):**
   - Follow-up Message Writer (no signup)
   - Quote-Leak Calculator ("quotes per month × average value × % unchased × recoverable %"; inputs only, with assumptions shown)
   - Review Link Finder + QR code generator for van and business cards
   - Seasonal landscaping marketing calendar (PDF; email capture)
   - "Is Checkatrade worth it?" lead-platform ROI calculator
5. **SEO pages:** `/for/landscapers`, `/for/fencing-contractors`, `/for/patio-installers`, `/for/painters-decorators`, plus guides: "How to follow up on a quote without sounding desperate (UK templates)", "How to get more Google reviews as a tradesperson", "What to put in a landscaping quote".
6. **Email onboarding (lifecycle):**
   - D0 welcome + "send your first nudge"
   - D1 "3 quotes, 2 minutes" (if fewer than 3 quotes)
   - D3 review link setup
   - D5 "your first win" story / tips
   - D10 trial ending + £ in play
   - D14 conversion
   - Weekly "Your week in wins" (retention)
7. **Retention campaigns:** a winter pause plan (£5), a spring wake-up campaign (Jan–Feb), an end-of-season "your year in wins" report (shareable).
8. **Partnerships (to approach after 25 customers):**
   - Independent builders' and landscape merchants (counter flyers, trade mornings)
   - Trade associations: e.g. the British Association of Landscape Industries (BALI), the Association of Professional Landscapers (APL), and the Federation of Master Builders (FMB) for later segments. Offer member discounts and educational webinars
   - Tradesperson insurers and accountants for sole traders (co-marketing: "win more work + get your MTD ready")
   - Van-wrap and printing companies (QR review cards)
   - Trade podcasts and YouTubers in UK landscaping
9. **Community:** a free "Van Office" WhatsApp community or Facebook group for UK trades. Weekly prompts: "share your best follow-up message", monthly live Q&A.

## 6. Budget (first 90 days)
| Item | £ |
|---|---|
| Content kit (mic, tripod) | 40–80 |
| Print/merch for merchants | 50–150 |
| Referral credits (cost of free months) | ~£0 cash |
| Paid ads | **0** |
| **Total** | **≈ £100–£250** |
