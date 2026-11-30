import "server-only";
import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public";

export type PublicBusiness = {
  id: string;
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
};

export const FREE_JOB_LIMIT = 12;

export const getPublicPage = cache(async (slug: string) => {
  if (!/^[a-z0-9-]{3,40}$/.test(slug)) return null;
  const supabase = createPublicClient();
  const { data: business } = await supabase
    .from("businesses")
    .select("id, slug, name, services, area, phone, whatsapp, instagram, google_review_url, brand_color, plan")
    .eq("slug", slug)
    .maybeSingle();
  if (!business) return null;
  const b = business as PublicBusiness;
  const [jobs, reviews] = await Promise.all([
    supabase
      .from("jobs")
      .select("id, title, caption, location, before_path, after_path, created_at")
      .eq("business_id", b.id)
      .order("created_at", { ascending: false })
      .limit(b.plan === "pro" ? 100 : FREE_JOB_LIMIT),
    supabase
      .from("reviews")
      .select("id, author_name, rating, body, created_at")
      .eq("business_id", b.id)
      .order("created_at", { ascending: false })
      .limit(50),
  ]);
  return {
    business: b,
    jobs: jobs.data ?? [],
    reviews: (reviews.data ?? []) as { id: string; author_name: string; rating: number; body: string; created_at: string }[],
  };
});
