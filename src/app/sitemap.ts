import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/public";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fixed: MetadataRoute.Sitemap = ["", "/pricing", "/tools/before-after-video", "/privacy", "/terms"].map((p) => ({ url: `${SITE_URL}${p}` }));
  try {
    const { data } = await createPublicClient().from("businesses").select("slug, created_at").limit(5000);
    return [...fixed, ...(data ?? []).map((b) => ({ url: `${SITE_URL}/${b.slug}`, lastModified: b.created_at }))];
  } catch {
    return fixed;
  }
}
