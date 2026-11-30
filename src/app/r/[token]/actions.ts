"use server";

import { revalidatePath } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { firstError, reviewSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/request";
import { after } from "next/server";
import { notifyNewReview } from "@/lib/notify";

export type ReviewState = { error?: string | null; done?: boolean } | null;

export async function submitReview(_prev: ReviewState, formData: FormData): Promise<ReviewState> {
  const parsed = reviewSchema.safeParse({
    token: formData.get("token") ?? "",
    author: formData.get("author") ?? "",
    rating: formData.get("rating") ?? 0,
    body: formData.get("body") ?? "",
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  const ip = await clientIp();
  if (!rateLimit(`review:${ip}`, 10, 60 * 60 * 1000)) return { error: "Please try again later." };

  const { token, author, rating, body } = parsed.data;
  const supabase = createPublicClient();
  // Which business this link belongs to comes from the database, never from the form
  const { data: lookup } = await supabase.rpc("get_review_request", { p_token: token });
  const slug = ((lookup as { business_slug: string }[] | null) ?? [])[0]?.business_slug ?? null;
  const { error } = await supabase.rpc("submit_review", { p_token: token, p_author: author, p_rating: rating, p_body: body });
  if (error) {
    return { error: error.message.includes("already") ? "This link has already been used. Thank you!" : "This review link isn't valid any more." };
  }
  if (slug) {
    revalidatePath(`/${slug}`);
    after(() => notifyNewReview(slug, { author, rating, body }));
  }
  return { done: true };
}
