"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isAdminEmail, requireUser } from "@/lib/data";
import { createAdminClient } from "@/lib/supabase/admin";
import { handOverPage } from "@/lib/handover";

export async function handOver(formData: FormData) {
  const user = await requireUser();
  if (!isAdminEmail(user.email)) redirect("/");
  const result = await handOverPage(createAdminClient(), String(formData.get("slug") ?? ""), String(formData.get("email") ?? ""));
  console.info(`[admin] ${user.email} handover ${String(formData.get("slug"))} -> ${String(formData.get("email"))}: ${result.ok ? "ok" : result.error}`);
  revalidatePath("/admin");
  const params = new URLSearchParams(result.ok ? { handed: `${result.slug} → ${result.email}` } : { error: result.error });
  redirect(`/admin?${params}`);
}
