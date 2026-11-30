import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

export type HandoverResult = { ok: true; email: string; slug: string } | { ok: false; error: string };

/**
 * Moves a page to another person's account (creating the account if needed), so a page the
 * founder set up for a business owner becomes theirs. They then sign in with their email code.
 */
export async function handOverPage(admin: SupabaseClient, slug: string, rawEmail: string): Promise<HandoverResult> {
  const email = rawEmail.trim().toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email)) return { ok: false, error: "Enter a valid email address" };

  const { data: business } = await admin.from("businesses").select("id, owner_id").eq("slug", slug.trim().toLowerCase()).maybeSingle();
  if (!business) return { ok: false, error: "No page with that address" };

  let { data: userId } = await admin.rpc("admin_user_id_by_email", { p_email: email });
  if (!userId) {
    const { data, error } = await admin.auth.admin.createUser({ email, email_confirm: true });
    if (error || !data.user) return { ok: false, error: "Couldn't create an account for that email" };
    userId = data.user.id;
  }
  if (userId === business.owner_id) return { ok: false, error: "That person already owns this page" };

  const { data: existing } = await admin.from("businesses").select("slug").eq("owner_id", userId).maybeSingle();
  if (existing) return { ok: false, error: `That email already has a page (/${existing.slug}). Each account can have one page.` };

  const { error } = await admin.from("businesses").update({ owner_id: userId }).eq("id", business.id);
  if (error) return { ok: false, error: "Couldn't move the page. Please try again." };
  return { ok: true, email, slug };
}
