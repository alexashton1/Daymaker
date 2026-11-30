"use server";

import { revalidatePath } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { firstError, reviewSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/request";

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
  const { error } = await supabase.rpc("submit_review", { p_token: token, p_author: author, p_rating: rating, p_body: body });
  if (error) {
    return { error: error.message.includes("already") ? "This link has already been used. Thank you!" : "This review link isn't valid any more." };
  }
  const slug = String(formData.get("slug") ?? "");
  if (/^[a-z0-9-]{3,40}$/.test(slug)) revalidatePath(`/${slug}`);
  return { done: true };
}
