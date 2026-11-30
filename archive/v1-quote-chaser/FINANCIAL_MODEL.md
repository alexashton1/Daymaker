# DAYMAKER — Financial Model

**Date:** 30 Nov 2026 · Every figure is an **estimate [E]** unless it's tagged [V] (verified price page) or [R] (third-party source). Currency is GBP. Assumed FX: **$1 = £0.79**.

---

## 1. Pricing (hypothesis, to be validated)

| Plan | Monthly | Annual (2 months free) | AI actions/month | Seats | Target share of paying customers |
|---|---|---|---|---|---|
| Free | £0 | – | 20 | 1 | (not counted) |
| Starter | £19 | £190 | 150 | 1 | 50% |
| **Growth** | **£39** | **£390** | 600 | 2 | 40% |
| Pro | £79 | £790 | 2,000 | 5 | 10% |

- **Blended ARPU = £33.00/month** (0.5×19 + 0.4×39 + 0.1×79).
- **Founding offer:** first 100 customers get Growth at £24/mo for life. This is excluded from the steady-state model. While founding members dominate, expect ARPU nearer £24–£28.
- **Competitor comparison points:** Tradify £37–£44/user [R]; Squeegee £16–£33 [R]; TradeSender £19 [R]; Checkatrade from £30 + VAT [V]; Jobber Connect ~$119–$139 US [R]; Podium ~$399+ [R].
- **Validation:** Van Westendorp questions in 20 interviews, plus a fake-door price test on the waitlist (we show prices and measure clicks per tier). Change prices before launch if the data says so.
- **VAT:** below the £90k VAT registration threshold we charge no VAT. Most of our customers are not VAT-registered, so a later "+VAT" would effectively be a 20% price rise for them. **Recommendation:** publish VAT-inclusive prices from day one. Around 230 customers takes us past £90k/yr and we must register; the effective net price then falls by 1/6 (see §5).

## 2. Unit economics per paying customer per month

| Item | Assumption | £/customer/month |
|---|---|---|
| Revenue (ARPU) | Blended mix above | **33.00** |
| AI usage | Claude Opus 5.5 at $4 in / $20 out per million tokens [V: Anthropic pricing, Nov 2026]. A follow-up draft ≈ 2.5k input + 0.7k output tokens ≈ $0.024 (≈ £0.019). A content pack ≈ $0.08. Voice extraction + speech-to-text ≈ £0.02. Typical use: Starter £1.00, Growth £3.00, Pro £6.50 | 2.35 |
| Payment processing | Stripe UK cards 1.5% + 20p [V] + Billing ~0.7% of volume [R; check the UK Billing rate] | 0.93 |
| Email / storage / misc | Resend, Supabase storage, optional SMS allowance | 0.40 |
| **Gross margin** | | **29.32 (≈ 89%)** |

**Worst-case AI exposure:** a Growth user who uses all 600 actions ≈ £12, which still leaves a positive margin at £39. Quotas protect us.

**Model choice sensitivity:** the default model is Claude Opus 5.5 because message quality and tone are the product. If the founder chooses a smaller model for high-volume routes (e.g. Claude Sonnet 5.5 at $2/$10, or Claude Haiku 5.5 at $0.10/$0.50 per million tokens), AI cost falls by roughly 50% to 95%. That decision is the founder's and should be made after comparing output quality.

## 3. Fixed monthly costs (step function)

| Customers | Hosting (Vercel Pro) | DB (Supabase Pro + compute) | Email (Resend) | Monitoring / analytics | Domain, Workspace, misc SaaS | **Total fixed** |
|---|---|---|---|---|---|---|
| 0–25 | £16 | £20 | £0 | £0 | £39 | **£75** |
| 50 | £16 | £28 | £16 | £10 | £40 | **£110** |
| 100 | £16 | £40 | £16 | £20 | £68 | **£160** |
| 250 | £32 | £80 | £40 | £50 | £118 | **£320** |
| 500 | £48 | £160 | £70 | £100 | £272 | **£650** |
| 1,000 | £80 | £320 | £140 | £200 | £560 | **£1,300** |

Excluded: founder salary, paid marketing, accountant (~£60–£100/mo), insurance (~£15/mo), and the ICO data protection fee (about £52/yr, tier 1; confirm on ico.org.uk). These are covered in §6.

## 4. Scenarios (steady state, standard pricing, before tax, before founder pay)

| Paying customers | Monthly revenue | AI cost | Stripe fees | Other variable | Fixed costs | Gross margin % | **Monthly net** | **Annualised net** |
|---|---|---|---|---|---|---|---|---|
| 10 | £330 | £24 | £9 | £4 | £75 | 89% | **£218** | £2,619 |
| 25 | £825 | £59 | £23 | £10 | £75 | 89% | **£658** | £7,897 |
| 50 | £1,650 | £118 | £46 | £20 | £110 | 89% | **£1,356** | £16,274 |
| 100 | £3,300 | £235 | £93 | £40 | £160 | 89% | **£2,772** | £33,269 |
| 250 | £8,250 | £588 | £231 | £100 | £320 | 89% | **£7,011** | £84,132 |
| 500 | £16,500 | £1,175 | £463 | £200 | £650 | 89% | **£14,012** | £168,144 |
| 1,000 | £33,000 | £2,350 | £926 | £400 | £1,300 | 89% | **£28,024** | £336,288 |

**VAT-adjusted view (VAT-inclusive prices, VAT-registered from about 230 customers):**
| Customers | Monthly net after VAT | Annualised |
|---|---|---|
| 250 | £5,636 | £67,632 |
| 500 | £11,262 | £135,144 |
| 1,000 | £22,524 | £270,288 |

## 5. Churn, LTV, CAC

- **Churn assumption:** 5%/month base case (SMB SaaS benchmarks cluster around 3–7%/month [R]). Expect seasonal spikes in Nov–Jan. Annual plans and a £5 "winter pause" reduce this.
- **LTV (gross-margin based) = ARPU × GM ÷ churn:**
  - 3% churn → **£977** · 5% churn → **£586** · 7% churn → **£419**
- **CAC (cash, excluding founder time):**
  - Organic phase (content, free tools, groups, partnerships): **£10–£40** per customer (small spend on tools, merch, local events, referral rewards).
  - Paid phase (only after evidence): expect **£80–£200** per customer on Meta/Google for a niche B2B micro audience [E]. Viable only if churn is ≤5% (LTV:CAC ≥ 3).
- **Payback:** organic about 1–2 months; paid about 3–7 months.

## 6. Break-even

| Break-even definition | Customers needed |
|---|---|
| Cover infrastructure (£75/mo) | **3** |
| Cover infrastructure + accountant, insurance, ICO, tools (~£200/mo) | **7** |
| "Ramen profitable": founder takes home ~£2,500/mo before tax, plus £200 overheads | **≈ 95** |
| Founder salary £4,000/mo + £1,000/mo marketing + overheads | **≈ 180** |

## 7. Launch budget

### Unavoidable (first 3 months)
| Item | Cost | Notes |
|---|---|---|
| Domain (.app or .co.uk) | £10–£20/yr | Check the trademark first |
| Vercel Pro | £16/mo from paid launch | The free Hobby plan is non-commercial only [R]. Use Hobby only for private dev previews |
| Supabase | £0 in dev → ~£20/mo (Pro) at launch | Pro for backups and no auto-pause |
| Claude API usage | ~£20 prepaid credit to start | Our own dev/testing plus early users |
| Resend | £0 (free tier, 3k emails/mo [R]) | Upgrade at about 50 customers |
| Stripe | £0 fixed; pay per transaction | Test mode is free |
| ICO data protection fee | ~£52/yr | Legally required when processing personal data |
| **Total, first 3 months** | **≈ £200–£260** | |

### Optional / recommended
| Item | Cost | When |
|---|---|---|
| Google Workspace (hello@ address) | ~£7/mo | Week 1 (looks professional for outreach) |
| Professional indemnity / cyber insurance | ~£10–£20/mo | Before paid launch |
| Limited company formation | ~£50 one-off | When revenue starts (liability, tax) |
| Legal template review (terms, DPA, privacy) | £0 (templates) to £300–£800 (solicitor) | Before campaigns ship |
| Lapel mic + phone tripod for YouTube | ~£40–£80 | Week 1 |
| CapCut / DaVinci Resolve (editing) | £0 | Free tiers are enough |
| Canva (thumbnails) | £0–£11/mo | Optional |
| Sentry, PostHog/Plausible | £0 (free tiers) | Day one |
| Merch for trade-counter visits (stickers, mugs) | £50–£150 | Month 2 |
| **Paid ads** | **£0 until validated** | Only after 50+ paying customers and churn below 6% |

**Total cash needed to reach first paying customers: under £300.** The binding constraint is founder time, not cash.

## 8. Key assumptions to validate (and how)
| Assumption | Test | Target |
|---|---|---|
| Owners send 10+ quotes/month in season | Interviews | Median ≥ 10 |
| They'll pay £19–£39 | Van Westendorp + fake-door test | ≥ 30% of interviewees say "acceptable" at £39 |
| AI cost ≈ £1–£3/user | Instrumented `ai_events` in beta | Within ±50% |
| Activation (3 quotes + 1 send in 48h) | Product analytics | ≥ 40% of signups |
| Trial → paid | Stripe | ≥ 15% of signups (≥ 40% of activated users) |
| Churn ≤ 5%/mo | Cohorts | Months 2–6 |
