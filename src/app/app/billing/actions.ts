"use server";

import { redirect } from "next/navigation";
import { requireBusiness, requireUser } from "@/lib/data";
import { billingEnabled, getStripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import { SITE_URL } from "@/lib/env";

export async function startCheckout(formData: FormData) {
  if (!billingEnabled()) redirect("/app/billing?error=off");
  const [business, user] = await Promise.all([requireBusiness(), requireUser()]);
  if (business.plan === "pro") redirect("/app/billing");
  const yearly = formData.get("interval") === "yearly" && process.env.STRIPE_PRICE_PRO_YEARLY;
  const price = yearly ? process.env.STRIPE_PRICE_PRO_YEARLY! : process.env.STRIPE_PRICE_PRO_MONTHLY!;

  const admin = createAdminClient();
  const { data: billing } = await admin.from("businesses").select("stripe_customer_id").eq("id", business.id).single();

  const session = await getStripe().checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price, quantity: 1 }],
    client_reference_id: business.id,
    metadata: { business_id: business.id },
    subscription_data: { metadata: { business_id: business.id } },
    ...(billing?.stripe_customer_id ? { customer: billing.stripe_customer_id } : { customer_email: user.email ?? undefined }),
    allow_promotion_codes: true,
    success_url: `${SITE_URL}/app/billing?success=1`,
    cancel_url: `${SITE_URL}/app/billing?cancelled=1`,
  });
  if (!session.url) redirect("/app/billing?error=checkout");
  redirect(session.url);
}

export async function openPortal() {
  if (!billingEnabled()) redirect("/app/billing?error=off");
  const business = await requireBusiness();
  const admin = createAdminClient();
  const { data } = await admin.from("businesses").select("stripe_customer_id").eq("id", business.id).single();
  if (!data?.stripe_customer_id) redirect("/app/billing?error=nocustomer");
  const portal = await getStripe().billingPortal.sessions.create({
    customer: data.stripe_customer_id,
    return_url: `${SITE_URL}/app/billing`,
  });
  redirect(portal.url);
}
