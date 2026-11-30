import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Business = {
  id: string;
  owner_id: string;
  slug: string;
  name: string;
  services: string | null;
  area: string | null;
  phone: string | null;
  whatsapp: string | null;
  instagram: string | null;
  google_review_url: string | null;
  brand_color: string;
  plan: "free" | "pro";
  notify_owner: boolean;
  created_at: string;
};

export type Job = {
  id: string;
  business_id: string;
  title: string;
  caption: string | null;
  location: string | null;
  before_path: string;
  after_path: string;
  created_at: string;
};

export type Review = {
  id: string;
  author_name: string;
  rating: number;
  body: string;
  hidden?: boolean;
  created_at: string;
};

/** The signed-in user, or a redirect to /login. */
export const requireUser = cache(async () => {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) redirect("/login");
  return { id: claims.sub as string, email: (claims.email as string | undefined) ?? null };
});

/** The signed-in user's business, or null if they haven't set one up yet. */
export const getMyBusiness = cache(async (): Promise<Business | null> => {
  const user = await requireUser();
  const supabase = await createClient();
  const { data, error } = await supabase.from("businesses").select("*").eq("owner_id", user.id).maybeSingle();
  if (error) throw new Error(`Could not load your business: ${error.message}`);
  return data as Business | null;
});

/** Like getMyBusiness but sends people without a business to setup. */
export async function requireBusiness(): Promise<Business> {
  const business = await getMyBusiness();
  if (!business) redirect("/app/setup");
  return business;
}

export function isAdminEmail(email: string | null): boolean {
  if (!email) return false;
  const admins = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return admins.includes(email.toLowerCase());
}
