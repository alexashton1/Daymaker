import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { getStripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import { applyStripeEvent } from "@/lib/billing-webhook";

export async function POST(request: NextRequest) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ error: "Billing is not configured" }, { status: 503 });
  }
  const signature = request.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "Missing signature" }, { status: 400 });

  const payload = await request.text();
  let event;
  try {
    event = getStripe().webhooks.constructEvent(payload, signature, secret);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    const result = await applyStripeEvent(event, createAdminClient());
    if (result.handled) revalidatePath("/", "layout");
    return NextResponse.json({ received: true, ...result });
  } catch (error) {
    console.error(`[stripe] failed to process ${event.type} ${event.id}`, error);
    // A 500 makes Stripe retry later
    return NextResponse.json({ error: "Processing failed" }, { status: 500 });
  }
}
