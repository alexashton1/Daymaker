"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireBusiness } from "@/lib/data";
import { firstError, jobSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { writeCaption, templateCaption } from "@/lib/caption";
import { PHOTO_BUCKET } from "@/lib/photos";

export type JobFormState = { error?: string | null } | null;

function ownsPath(businessId: string, path: string) {
  return path.startsWith(`${businessId}/`) && !path.includes("..") && /^[0-9a-f-]+\/[0-9a-zA-Z._-]+$/.test(path);
}

export async function createJob(_prev: JobFormState, formData: FormData): Promise<JobFormState> {
  const business = await requireBusiness();
  const parsed = jobSchema.safeParse({
    title: formData.get("title") ?? "",
    caption: formData.get("caption") ?? "",
    location: formData.get("location") ?? "",
    before_path: formData.get("before_path") ?? "",
    after_path: formData.get("after_path") ?? "",
    consent: formData.get("consent") ?? "",
  });
  if (!parsed.success) {
    const missingPhoto = parsed.error.issues.some((i) => i.path[0] === "before_path" || i.path[0] === "after_path");
    return { error: missingPhoto ? "Add both a before and an after photo" : firstError(parsed.error) };
  }
  const { before_path, after_path, title, caption, location } = parsed.data;
  if (!ownsPath(business.id, before_path) || !ownsPath(business.id, after_path)) {
    return { error: "Please upload the photos again" };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("jobs")
    .insert({ title, caption, location, before_path, after_path, business_id: business.id, consent_confirmed: true })
    .select("id")
    .single();
  if (error || !data) return { error: "We couldn't save the job. Please try again." };

  revalidatePath("/app");
  revalidatePath(`/${business.slug}`);
  redirect(`/app/jobs/${data.id}?new=1`);
}

async function loadPhoto(path: string) {
  const supabase = await createClient();
  const { data, error } = await supabase.storage.from(PHOTO_BUCKET).download(path);
  if (error || !data) return null;
  if (data.size > 6 * 1024 * 1024) return null;
  const type = data.type === "image/png" || data.type === "image/webp" ? data.type : "image/jpeg";
  return { data: Buffer.from(await data.arrayBuffer()).toString("base64"), mediaType: type as "image/jpeg" | "image/png" | "image/webp" };
}

export async function suggestCaption(input: {
  before_path: string;
  after_path: string;
  title: string;
  location: string;
  notes: string;
}): Promise<{ caption: string; source: "ai" | "template" }> {
  const business = await requireBusiness();
  const title = input.title.trim().slice(0, 80) || "Another job done";
  const location = input.location.trim().slice(0, 60) || null;
  const notes = input.notes.trim().slice(0, 400) || null;

  if (!rateLimit(`caption:${business.id}`, 40, 24 * 60 * 60 * 1000)) {
    return { caption: templateCaption({ title, location, notes }), source: "template" };
  }
  const [before, after] =
    ownsPath(business.id, input.before_path) && ownsPath(business.id, input.after_path)
      ? await Promise.all([loadPhoto(input.before_path), loadPhoto(input.after_path)])
      : [null, null];

  return writeCaption({
    businessName: business.name,
    services: business.services,
    title,
    location,
    notes,
    before,
    after,
  });
}

export type EditJobState = { error?: string | null; ok?: string | null } | null;

export async function updateJob(_prev: EditJobState, formData: FormData): Promise<EditJobState> {
  const business = await requireBusiness();
  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const caption = String(formData.get("caption") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  if (title.length < 2 || title.length > 80) return { error: "Give the job a short title (2-80 characters)" };
  if (caption.length > 600) return { error: "Keep the caption under 600 characters" };
  if (location.length > 60) return { error: "Keep the area under 60 characters" };

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("jobs")
    .update({ title, caption: caption || null, location: location || null })
    .eq("id", id)
    .eq("business_id", business.id)
    .select("id");
  if (error || !data?.length) return { error: "We couldn't save that. Please try again." };
  revalidatePath(`/app/jobs/${id}`);
  revalidatePath("/app");
  revalidatePath(`/${business.slug}`);
  return { ok: "Saved. Your page is updated." };
}
