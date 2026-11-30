import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { buttonStyles } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pricing",
  description: "DAYMAKER is free for small service businesses. Pro is £8 a month for no branding and unlimited jobs.",
};

const free = ["Your own page with before & afters", "Up to 12 latest jobs shown", "Captions written for you", "8-second videos for Reels & TikTok (small watermark)", "Review links and quote requests", "Email alerts"];
const pro = ["Everything in Free", "No DAYMAKER badge", "Videos without the watermark", "Every job shown on your page", "Your own web address (coming soon)", "Priority help"];

export default function Pricing() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-10">
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Simple pricing</h1>
        <p className="mt-3 text-lg text-muted">Free for good. Upgrade only if you want to. No contracts, cancel any time.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <section className="rounded-[var(--radius-card)] bg-white p-6">
            <h2 className="font-display text-2xl font-extrabold">Free</h2>
            <p className="mt-1 text-3xl font-extrabold">£0</p>
            <ul className="mt-4 flex flex-col gap-2">
              {free.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="text-good" aria-hidden="true">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link href="/login" className={`${buttonStyles.primary} mt-6 w-full`}>
              Get your free page
            </Link>
          </section>
          <section className="rounded-[var(--radius-card)] bg-deep p-6 text-white">
            <h2 className="font-display text-2xl font-extrabold">Pro</h2>
            <p className="mt-1 text-3xl font-extrabold">
              £8<span className="text-base font-semibold text-white/80"> a month, or £80 a year</span>
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {pro.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="text-sun" aria-hidden="true">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link href="/login" className={`${buttonStyles.sun} mt-6 w-full`}>
              Start free, upgrade any time
            </Link>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
