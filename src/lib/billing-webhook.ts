import "server-only";
import type Stripe from "stripe";
import type { SupabaseClient } from "@supabase/supabase-js";
import { isProStatus } from "@/lib/stripe";

type Result = { handled: boolean; note: string };

/**
 * Applies a verified Stripe event to the database. Safe to run twice for the same event.
 * `admin` must be a service-role client (owners can't change their own plan).
 */
export async function applyStripeEvent(event: Stripe.Event, admin: SupabaseClient): Promise<Result> {
  const { data: seen } = await admin.from("stripe_events").select("id").eq("id", event.id).maybeSingle();
  if (seen) return { handled: true, note: "already processed" };

  let result: Result = { handled: false, note: `ignored ${event.type}` };

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const businessId = session.client_reference_id ?? session.metadata?.business_id;
    if (businessId && session.mode === "subscription") {
      const paid = session.payment_status === "paid" || session.payment_status === "no_payment_required";
      const { error } = await admin
        .from("businesses")
        .update({
          stripe_customer_id: typeof session.customer === "string" ? session.customer : (session.customer?.id ?? null),
          stripe_subscription_id: typeof session.subscription === "string" ? session.subscription : (session.subscription?.id ?? null),
          ...(paid ? { plan: "pro", subscription_status: "active" } : {}),
        })
        .eq("id", businessId);
      if (error) throw new Error(`Could not update business: ${error.message}`);
      result = { handled: true, note: paid ? "upgraded to pro" : "linked customer, awaiting payment" };
    }
  }

  if (
    event.type === "customer.subscription.created" ||
    event.type === "customer.subscription.updated" ||
    event.type === "customer.subscription.deleted"
  ) {
    const sub = event.data.object as Stripe.Subscription;
    const status = event.type === "customer.subscription.deleted" ? "canceled" : sub.status;
    const customerId = typeof sub.customer === "string" ? sub.customer : sub.customer.id;
    const businessId = sub.metadata?.business_id;
    const update = { plan: isProStatus(status) ? "pro" : "free", subscription_status: status, stripe_subscription_id: sub.id, stripe_customer_id: customerId };
    const query = businessId
      ? admin.from("businesses").update(update).eq("id", businessId)
      : admin.from("businesses").update(update).eq("stripe_customer_id", customerId);
    const { error } = await query;
    if (error) throw new Error(`Could not update business: ${error.message}`);
    result = { handled: true, note: `subscription ${status}` };
  }

  await admin.from("stripe_events").insert({ id: event.id, type: event.type });
  return result;
}
