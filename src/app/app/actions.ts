"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { requireBusiness, requireUser } from "@/lib/data";
import { PHOTO_BUCKET } from "@/lib/photos";

export async function setReviewHidden(formData: FormData) {
  const business = await requireBusiness();
  const id = String(formData.get("id") ?? "");
  const hidden = formData.get("hidden") === "true";
  const supabase = await createClient();
  await supabase.from("reviews").update({ hidden }).eq("id", id).eq("business_id", business.id);
  revalidatePath("/app");
  revalidatePath(`/${business.slug}`);
}

export async function markQuoteSeen(formData: FormData) {
  const business = await requireBusiness();
  const id = String(formData.get("id") ?? "");
  const supabase = await createClient();
  await supabase.from("quote_requests").update({ seen: true }).eq("id", id).eq("business_id", business.id);
  revalidatePath("/app");
}

export async function deleteJob(formData: FormData) {
  const business = await requireBusiness();
  const id = String(formData.get("id") ?? "");
  const supabase = await createClient();
  const { data: job } = await supabase
    .from("jobs")
    .select("before_path, after_path")
    .eq("id", id)
    .eq("business_id", business.id)
    .maybeSingle();
  if (job) {
    await supabase.from("jobs").delete().eq("id", id).eq("business_id", business.id);
    await supabase.storage.from(PHOTO_BUCKET).remove([job.before_path, job.after_path]);
  }
  revalidatePath("/app");
  revalidatePath(`/${business.slug}`);
  redirect("/app");
}

export async function createReviewRequest(
  _prev: { token?: string; error?: string } | null,
  formData: FormData,
): Promise<{ token?: string; error?: string }> {
  const business = await requireBusiness();
  const jobId = String(formData.get("job_id") ?? "") || null;
  const customerName = String(formData.get("customer_name") ?? "").trim().slice(0, 60) || null;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("review_requests")
    .insert({ business_id: business.id, job_id: jobId, customer_name: customerName })
    .select("token")
    .single();
  if (error || !data) return { error: "We couldn't create the link. Please try again." };
  return { token: data.token };
}

/** Permanently deletes the account, the business, every job, review and photo. */
export async function deleteAccount(formData: FormData) {
  const user = await requireUser();
  if (String(formData.get("confirm") ?? "").trim().toUpperCase() !== "DELETE") {
    redirect("/app/settings?delete=confirm");
  }
  const admin = createAdminClient();
  const { data: business } = await admin.from("businesses").select("id").eq("owner_id", user.id).maybeSingle();
  if (business) {
    // remove every photo in the business's folder (paginated)
    for (;;) {
      const { data: files } = await admin.storage.from(PHOTO_BUCKET).list(business.id, { limit: 100 });
      if (!files || files.length === 0) break;
      await admin.storage.from(PHOTO_BUCKET).remove(files.map((f) => `${business.id}/${f.name}`));
      if (files.length < 100) break;
    }
  }
  // deleting the auth user cascades to the business and all its rows
  await admin.auth.admin.deleteUser(user.id);
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/?deleted=1");
}

export async function setNotifications(formData: FormData) {
  const user = await requireUser();
  const on = formData.get("notify_owner") === "on";
  const supabase = await createClient();
  await supabase.from("businesses").update({ notify_owner: on }).eq("owner_id", user.id);
  revalidatePath("/app/settings");
  redirect(`/app/settings?emails=${on ? "on" : "off"}`);
}
