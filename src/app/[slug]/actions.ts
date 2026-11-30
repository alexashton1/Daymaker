"use server";

import { createPublicClient } from "@/lib/supabase/public";
import { firstError, quoteSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { clientIp } from "@/lib/request";
import { after } from "next/server";
import { notifyQuoteRequest } from "@/lib/notify";

export type QuoteState = { error?: string | null; ok?: string | null } | null;

export async function submitQuote(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  const parsed = quoteSchema.safeParse({
    slug: formData.get("slug") ?? "",
    name: formData.get("name") ?? "",
    contact: formData.get("contact") ?? "",
    message: formData.get("message") ?? "",
    website: formData.get("website") ?? "",
  });
  if (!parsed.success) {
    if (parsed.error.issues.some((i) => i.path[0] === "website")) return { ok: "Thanks! Your request has been sent." };
    return { error: firstError(parsed.error) };
  }
  const ip = await clientIp();
  if (!rateLimit(`quote:${ip}`, 5, 10 * 60 * 1000)) {
    return { error: "You've sent a few requests already. Please try again in a few minutes." };
  }
  const { slug, name, contact, message } = parsed.data;
  const supabase = createPublicClient();
  const { error } = await supabase.rpc("submit_quote_request", {
    p_slug: slug,
    p_name: name,
    p_contact: contact,
    p_message: message,
  });
  if (error) return { error: "Sorry, that didn't send. Please try again or use WhatsApp." };
  after(() => notifyQuoteRequest(slug, { name, contact, message: message || null }));
  return { ok: "Thanks! Your request has been sent. They'll be in touch soon." };
}
