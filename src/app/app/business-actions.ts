"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { businessSchema, firstError } from "@/lib/validation";
import { requireUser } from "@/lib/data";

export type FormState = { error?: string | null; ok?: string | null } | null;

function readBusinessForm(formData: FormData) {
  return businessSchema.safeParse({
    name: formData.get("name") ?? "",
    slug: formData.get("slug") ?? "",
    services: formData.get("services") ?? "",
    area: formData.get("area") ?? "",
    phone: formData.get("phone") ?? "",
    whatsapp: formData.get("whatsapp") ?? "",
    instagram: formData.get("instagram") ?? "",
    google_review_url: formData.get("google_review_url") ?? "",
    brand_color: formData.get("brand_color") || "#0E3B43",
  });
}

export async function createBusiness(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = readBusinessForm(formData);
  if (!parsed.success) return { error: firstError(parsed.error) };

  const supabase = await createClient();
  const { error } = await supabase.from("businesses").insert({ ...parsed.data, owner_id: user.id });
  if (error) {
    if (error.code === "23505") {
      return error.message.includes("owner_id")
        ? { error: "You already have a page. Go to your dashboard." }
        : { error: "That page address is taken. Try another one." };
    }
    return { error: "We couldn't save that. Please try again." };
  }
  revalidatePath("/app", "layout");
  redirect("/app?welcome=1");
}

export async function updateBusiness(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = readBusinessForm(formData);
  if (!parsed.success) return { error: firstError(parsed.error) };

  const supabase = await createClient();
  const { data: before } = await supabase.from("businesses").select("slug").eq("owner_id", user.id).single();
  const { error } = await supabase.from("businesses").update(parsed.data).eq("owner_id", user.id);
  if (error) {
    if (error.code === "23505") return { error: "That page address is taken. Try another one." };
    return { error: "We couldn't save that. Please try again." };
  }
  revalidatePath("/app", "layout");
  if (before?.slug) revalidatePath(`/${before.slug}`);
  revalidatePath(`/${parsed.data.slug}`);
  return { ok: "Saved. Your page is updated." };
}
