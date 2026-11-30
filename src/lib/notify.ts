import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import { newReviewEmail, quoteRequestEmail, sendEmail } from "@/lib/email";

/** Looks up a business owner's email (server-only, needs the secret key). */
async function ownerFor(slug: string) {
  if (!process.env.SUPABASE_SECRET_KEY) return null;
  const admin = createAdminClient();
  const { data: business } = await admin
    .from("businesses")
    .select("name, slug, owner_id, notify_owner")
    .eq("slug", slug)
    .maybeSingle();
  if (!business || !business.notify_owner) return null;
  const { data } = await admin.auth.admin.getUserById(business.owner_id);
  const email = data?.user?.email;
  return email ? { email, name: business.name as string, slug: business.slug as string } : null;
}

export async function notifyQuoteRequest(slug: string, quote: { name: string; contact: string; message: string | null }) {
  try {
    const owner = await ownerFor(slug);
    if (!owner) return;
    await sendEmail({ to: owner.email, ...quoteRequestEmail({ businessName: owner.name, ...quote }) });
  } catch (error) {
    console.error("[notify] quote request email failed", error);
  }
}

export async function notifyNewReview(slug: string, review: { author: string; rating: number; body: string }) {
  try {
    const owner = await ownerFor(slug);
    if (!owner) return;
    await sendEmail({ to: owner.email, ...newReviewEmail({ businessName: owner.name, slug: owner.slug, ...review }) });
  } catch (error) {
    console.error("[notify] review email failed", error);
  }
}
