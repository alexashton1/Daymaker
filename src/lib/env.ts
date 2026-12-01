export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

export function siteHost() {
  return SITE_URL.replace(/^https?:\/\//, "");
}

/** Optional. When empty, the site shows no support email anywhere. */
export const SUPPORT_EMAIL = (process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "").trim();

/** Optional. Who runs DAYMAKER, shown on the privacy page when set (e.g. a company name). */
export const OPERATOR_NAME = (process.env.NEXT_PUBLIC_OPERATOR_NAME ?? "").trim();
