# Good morning. Here's your plan for today

Everything below is in order. Total time: about **3 hours**, spread over the day.
Ticking these off gets DAYMAKER **live on the internet, with your first outreach messages sent, by tonight.**

---

## What I built overnight (5-minute read)
On top of yesterday's app:
- ✅ **Email alerts.** Owners get an email the moment someone asks for a quote or leaves a review (they can switch it off in Settings).
- ✅ **Weekly summary email** every Monday morning: "41 people looked at your page, 3 asked for a quote. Add this week's best job." Brings owners back each week.
- ✅ **Getting-started checklist** on the dashboard (first job → 3 jobs → link in bio → first review), with a progress bar.
- ✅ **Edit a job**: fix typos in the title, area or caption.
- ✅ **Pro plan, £8/month or £80/year**, using Stripe: checkout, a billing page where Pro customers can manage or cancel, and automatic switching between Free and Pro when people pay or cancel. It stays hidden ("coming soon") until you add Stripe keys, so nothing changes until you're ready.
- ✅ **Pricing page** at `/pricing`.
- ✅ **Page handover** on the admin page. Build a page *for* an owner under your own email alias, then hand it to their email. Made for your Stage 0 outreach.
- ✅ **"Add to home screen"** icons, so the app feels like a real app on owners' phones.
- ✅ **Content plan** for your first 14 days of videos ([CONTENT_PLAN.md](CONTENT_PLAN.md)), with full scripts for days 1–3.

**Tests:** 40 automated tests pass. They cover:
- **Security:** one business can never see or change another's data, and owners can't give themselves Pro for free.
- **Payments:** the Pro plan switches on and off correctly.
- **Emails:** they go to the right owner, and anything a customer types is made safe before it goes into an email.
- **Weekly summary and page handover.**

The full browser journey also passes on phone and desktop.

**Not tested with real services yet:** AI captions, emails and payments all need real accounts (below). Each one switches itself off cleanly until its key is added.

---

## ☕ 1. Pick the name and domain (20 min)
1. Search "DAYMAKER" on the UK trademark register: https://trademarks.ipo.gov.uk/ipo-tmtext. Check classes 9, 35 and 42. Other companies use the name in unrelated areas (staff recognition, cake gifting).
2. Decide: keep **DAYMAKER**, or pick something more specific. Ideas: *Proofpage*, *BeforeAfter.page*, *Shinepage*, *WorkProof*. Short, easy to say on the phone, and the .com or .co.uk is free.
3. Buy the domain (about £10/year) from Cloudflare, Namecheap or Porkbun. Don't add extras.

➡️ **Tell me the name.** If it changes, I'll update every mention in the app in one go.

## 🧱 2. Create the accounts (30 min, all free to start)
Use the same email for everything. Write passwords in a password manager.
1. **Supabase** (database, logins, photos): https://supabase.com → New project → region **London (eu-west-2)** → save the database password.
2. **Vercel** (hosting): https://vercel.com → sign up with GitHub → you'll import the repo in step 3.
3. **Resend** (emails): https://resend.com → add your domain → follow its DNS instructions (copy and paste 3 records at your domain provider).
4. Optional today: **Anthropic** for AI captions (https://console.anthropic.com → API keys, set a £10/month limit) and **Stripe** for payments (https://dashboard.stripe.com, stay in **test mode**).

## 🚀 3. Go live together (45 min, with me)
Start a session and say **"Let's deploy"**. I'll walk you through each screen. Roughly:
- Push the database to your Supabase project (two commands, I'll give them to you).
- Switch on email codes in Supabase (paste the template I made).
- Import the GitHub repo into Vercel, paste the keys, deploy.
- Point your domain at Vercel.
- Test it together on your phone: sign up, add a job, make a video.

**Costs once live:** Vercel Pro about £16/month (required for a business). Supabase is free to start; Pro at about £20/month when real customers rely on it. Everything else is free at your size.

## 📝 4. Legal basics (before public launch, not today)
Personal details are kept off the site for now. Before the site is public, UK law needs the privacy page to say who runs it and how to contact them. A **business name and a business email** are enough; no home address. Set them as `NEXT_PUBLIC_OPERATOR_NAME` and `NEXT_PUBLIC_SUPPORT_EMAIL`, then pay the ICO data protection fee (about £52/year): https://ico.org.uk/for-organisations/data-protection-fee/

## 📣 5. First outreach (45 min) — the most important thing today
Follow [OUTREACH.md](OUTREACH.md):
1. Find **15 cleaners or detailers** on Instagram who post before/afters (hashtags are in OUTREACH.md). Add them to a simple list.
2. Send **5 personal messages** today using the template. Change the first line each time to mention a real job of theirs.
3. Don't wait for replies to do the rest of your day.

## 🎥 6. Film Day 1 (30 min, optional today)
Script is in [CONTENT_PLAN.md](CONTENT_PLAN.md) → "Day 1". Phone, natural light, about 35 seconds. Don't edit for hours; done beats perfect.

---

## Decisions I need from you (reply in one message)
1. **Name:** keep DAYMAKER, or a new one?
2. **Domain** you bought.
3. ~~Operator name and support email~~ (kept off for now; needed before public launch).
4. ~~AI captions~~ (later).
5. **Shall I open a pull request** to merge this work into your main branch? (Everything is safely on the branch `claude/daymaker-market-research-7f1a9w`.)

## What I'll do next (once you're back)
- Deploy with you, and fix anything that shows up on real phones.
- Update the name everywhere if you change it.
- Build your first customers' pages with you from their photos (using the handover tool).
- Next features, driven by what the first owners say. Likely candidates: a custom web address for Pro, review reminders, and a public "best before/afters in [city]" gallery for search traffic.
