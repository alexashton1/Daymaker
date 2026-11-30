import "server-only";
import Stripe from "stripe";

export const PRO_PRICE_LABEL = { monthly: "£8 a month", yearly: "£80 a year" };

export function billingEnabled(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_PRICE_PRO_MONTHLY);
}

export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
  return new Stripe(key, { maxNetworkRetries: 2 });
}

/** Statuses that keep Pro switched on. */
export function isProStatus(status: string | null | undefined): boolean {
  return status === "active" || status === "trialing" || status === "past_due";
}
