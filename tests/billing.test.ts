/** Stripe webhook tests against the local database, using signed test events (no network calls to Stripe). */
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ revalidatePath: () => {} }));

const WEBHOOK_SECRET = "whsec_test_secret";
process.env.STRIPE_SECRET_KEY = "sk_test_dummy";
process.env.STRIPE_WEBHOOK_SECRET = WEBHOOK_SECRET;

const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const stripe = new Stripe("sk_test_dummy");
const run = Date.now().toString(36);
let userId = "";
let businessId = "";

async function send(event: Record<string, unknown>, opts: { badSignature?: boolean } = {}) {
  const { POST } = await import("@/app/api/stripe/webhook/route");
  const payload = JSON.stringify(event);
  const header = stripe.webhooks.generateTestHeaderString({ payload, secret: opts.badSignature ? "whsec_wrong" : WEBHOOK_SECRET });
  const request = new Request("http://localhost/api/stripe/webhook", {
    method: "POST",
    headers: { "stripe-signature": header, "content-type": "application/json" },
    body: payload,
  });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return POST(request as any);
}

async function plan() {
  const { data } = await admin.from("businesses").select("plan, subscription_status, stripe_customer_id").eq("id", businessId).single();
  return data!;
}

beforeAll(async () => {
  const { data } = await admin.auth.admin.createUser({ email: `billing-${run}@example.com`, email_confirm: true });
  userId = data.user!.id;
  const { data: b } = await admin.from("businesses").insert({ owner_id: userId, slug: `billing-${run}`, name: "Billing test" }).select("id").single();
  businessId = b!.id;
});

afterAll(async () => {
  await admin.auth.admin.deleteUser(userId);
});

describe("Stripe webhook", () => {
  it("rejects events with a bad signature", async () => {
    const res = await send({ id: `evt_bad_${run}`, type: "checkout.session.completed", data: { object: {} } }, { badSignature: true });
    expect(res.status).toBe(400);
    expect((await plan()).plan).toBe("free");
  });

  it("upgrades to Pro when checkout completes", async () => {
    const res = await send({
      id: `evt_checkout_${run}`,
      object: "event",
      type: "checkout.session.completed",
      data: {
        object: {
          object: "checkout.session",
          mode: "subscription",
          payment_status: "paid",
          client_reference_id: businessId,
          customer: `cus_${run}`,
          subscription: `sub_${run}`,
          metadata: { business_id: businessId },
        },
      },
    });
    expect(res.status).toBe(200);
    expect(await plan()).toMatchObject({ plan: "pro", subscription_status: "active", stripe_customer_id: `cus_${run}` });
  });

  it("ignores a retried event", async () => {
    await admin.from("businesses").update({ plan: "free" }).eq("id", businessId);
    const res = await send({
      id: `evt_checkout_${run}`,
      object: "event",
      type: "checkout.session.completed",
      data: { object: { mode: "subscription", payment_status: "paid", client_reference_id: businessId, customer: `cus_${run}`, subscription: `sub_${run}` } },
    });
    expect(await res.json()).toMatchObject({ note: "already processed" });
    expect((await plan()).plan).toBe("free");
    await admin.from("businesses").update({ plan: "pro" }).eq("id", businessId);
  });

  it("keeps Pro while a payment is retrying, and drops to Free when cancelled", async () => {
    const sub = (status: string) => ({ object: "subscription", id: `sub_${run}`, customer: `cus_${run}`, status, metadata: {} });
    await send({ id: `evt_pd_${run}`, object: "event", type: "customer.subscription.updated", data: { object: sub("past_due") } });
    expect((await plan()).plan).toBe("pro");
    await send({ id: `evt_del_${run}`, object: "event", type: "customer.subscription.deleted", data: { object: sub("canceled") } });
    expect(await plan()).toMatchObject({ plan: "free", subscription_status: "canceled" });
  });

  it("returns 503 when billing isn't configured", async () => {
    const saved = process.env.STRIPE_WEBHOOK_SECRET;
    delete process.env.STRIPE_WEBHOOK_SECRET;
    const res = await send({ id: `evt_x_${run}`, type: "ping", data: { object: {} } });
    expect(res.status).toBe(503);
    process.env.STRIPE_WEBHOOK_SECRET = saved;
  });
});
