import type { Metadata } from "next";
import Link from "next/link";
import { Card, buttonStyles } from "@/components/ui";
import { requireBusiness } from "@/lib/data";
import { billingEnabled, PRO_PRICE_LABEL } from "@/lib/stripe";
import { openPortal, startCheckout } from "./actions";

export const metadata: Metadata = { title: "Plan" };

const PRO = [
  "No DAYMAKER badge on your page",
  "Videos without the watermark",
  "Show every job, not just your latest 12",
  "Your own web address (coming soon)",
];

export default async function BillingPage({ searchParams }: { searchParams: Promise<{ success?: string; cancelled?: string; error?: string }> }) {
  const [params, business] = await Promise.all([searchParams, requireBusiness()]);
  const enabled = billingEnabled();
  const isPro = business.plan === "pro";
  return (
    <div className="flex flex-col gap-6">
      <Link href="/app/settings" className="inline-flex min-h-11 items-center text-sm font-semibold text-deep">
        ← Settings
      </Link>
      <h1 className="font-display text-3xl font-extrabold tracking-tight">Your plan</h1>
      {params.success ? (
        <p role="status" className="pop-in rounded-xl bg-good/10 px-4 py-3 font-medium text-good">
          Thank you! Pro switches on as soon as Stripe confirms the payment (usually a few seconds). Refresh if it hasn&apos;t yet.
        </p>
      ) : null}
      {params.cancelled ? <p className="rounded-xl bg-white px-4 py-3">No problem. Nothing was charged.</p> : null}
      {params.error ? (
        <p role="alert" className="rounded-xl bg-bad/10 px-4 py-3 font-medium text-bad">
          {params.error === "off" ? "Payments aren't switched on yet." : "Something went wrong opening billing. Please try again."}
        </p>
      ) : null}

      <Card>
        <p className="text-sm font-semibold text-muted">Current plan</p>
        <p className="font-display text-3xl font-extrabold">{isPro ? "Pro" : "Free"}</p>
        {isPro ? (
          <form action={openPortal} className="mt-4">
            <button className={buttonStyles.ghost} disabled={!enabled}>
              Manage billing, invoices or cancel
            </button>
          </form>
        ) : (
          <p className="mt-1 text-muted">Your page, jobs, videos and reviews are free, for good.</p>
        )}
      </Card>

      {!isPro ? (
        <Card className="bg-deep text-white">
          <h2 className="font-display text-2xl font-extrabold">DAYMAKER Pro</h2>
          <p className="mt-1 text-white/85">
            {PRO_PRICE_LABEL.monthly}, or {PRO_PRICE_LABEL.yearly} (2 months free). Cancel any time.
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {PRO.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-sun" aria-hidden="true">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
          {enabled ? (
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              <form action={startCheckout}>
                <input type="hidden" name="interval" value="monthly" />
                <button className={`${buttonStyles.sun} w-full`}>Go Pro monthly</button>
              </form>
              {process.env.STRIPE_PRICE_PRO_YEARLY ? (
                <form action={startCheckout}>
                  <input type="hidden" name="interval" value="yearly" />
                  <button className="inline-flex min-h-12 w-full items-center justify-center rounded-2xl border-[1.5px] border-white/50 px-5 font-bold">
                    Go Pro yearly
                  </button>
                </form>
              ) : null}
            </div>
          ) : (
            <p className="mt-6 rounded-xl bg-white/10 px-4 py-3 text-sm">Pro is coming soon. We&apos;ll let you know when it&apos;s ready.</p>
          )}
        </Card>
      ) : null}
    </div>
  );
}
