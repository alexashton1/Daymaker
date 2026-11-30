import "server-only";
import { Resend } from "resend";
import { SITE_URL } from "@/lib/env";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

type Email = { to: string; subject: string; html: string; text: string; replyTo?: string };

/** Sends an email through Resend. Without RESEND_API_KEY it logs and skips (local development). */
export async function sendEmail(email: Email): Promise<{ sent: boolean }> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.info(`[email skipped: no RESEND_API_KEY] to=${email.to} subject="${email.subject}"`);
    return { sent: false };
  }
  try {
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
      from: process.env.EMAIL_FROM || "DAYMAKER <onboarding@resend.dev>",
      to: email.to,
      subject: email.subject,
      html: email.html,
      text: email.text,
      replyTo: email.replyTo,
    });
    if (error) {
      console.error(`[email] Resend error: ${error.name}: ${error.message}`);
      return { sent: false };
    }
    return { sent: true };
  } catch (error) {
    console.error("[email] failed to send", error);
    return { sent: false };
  }
}

function layout(title: string, body: string, cta: { label: string; href: string }) {
  return `<div style="font-family:Inter,Arial,sans-serif;max-width:520px;margin:0 auto;padding:28px 22px;color:#0E2A30">
  <p style="font-size:18px;font-weight:800;margin:0 0 18px">daymaker</p>
  <h1 style="font-size:22px;line-height:1.3;margin:0 0 14px">${title}</h1>
  ${body}
  <p style="margin:24px 0 0"><a href="${cta.href}" style="display:inline-block;background:#0E3B43;color:#ffffff;text-decoration:none;font-weight:700;padding:14px 20px;border-radius:14px">${cta.label}</a></p>
  <p style="font-size:12px;color:#4F6468;margin:28px 0 0">You're getting this because you have a DAYMAKER page. Turn these emails off in Settings.</p>
</div>`;
}

export function quoteRequestEmail(input: { businessName: string; name: string; contact: string; message: string | null }) {
  const isEmail = /^\S+@\S+\.\S+$/.test(input.contact);
  const contactHref = isEmail ? `mailto:${input.contact}` : `tel:${input.contact.replace(/[^0-9+]/g, "")}`;
  const subject = `New quote request from ${input.name.slice(0, 60)}`;
  const html = layout(
    `${escapeHtml(input.name)} would like a quote`,
    `<p style="font-size:16px;margin:0 0 6px"><b>Contact:</b> <a href="${escapeHtml(contactHref)}" style="color:#0E3B43">${escapeHtml(input.contact)}</a></p>
     ${input.message ? `<p style="font-size:16px;line-height:1.5;margin:12px 0 0;padding:14px;background:#F5F7F7;border-radius:12px;white-space:pre-line">${escapeHtml(input.message)}</p>` : ""}
     <p style="font-size:14px;color:#4F6468;margin:14px 0 0">Tip: people who get a reply within the hour are much more likely to book.</p>`,
    { label: "Open my dashboard", href: `${SITE_URL}/app` },
  );
  const text = `${input.name} would like a quote from ${input.businessName}.\nContact: ${input.contact}\n${input.message ? `\n${input.message}\n` : ""}\nOpen your dashboard: ${SITE_URL}/app`;
  return { subject, html, text, replyTo: isEmail ? input.contact : undefined };
}

export function newReviewEmail(input: { businessName: string; author: string; rating: number; body: string; slug: string }) {
  const stars = "★".repeat(input.rating) + "☆".repeat(5 - input.rating);
  const subject = `New ${input.rating}-star review from ${input.author.slice(0, 60)}`;
  const html = layout(
    `${stars} from ${escapeHtml(input.author)}`,
    `<p style="font-size:16px;line-height:1.5;margin:0;padding:14px;background:#F5F7F7;border-radius:12px">${escapeHtml(input.body)}</p>
     <p style="font-size:14px;color:#4F6468;margin:14px 0 0">It's already showing on your page.</p>`,
    { label: "See my page", href: `${SITE_URL}/${input.slug}` },
  );
  const text = `${input.author} left a ${input.rating}-star review for ${input.businessName}:\n\n${input.body}\n\nSee your page: ${SITE_URL}/${input.slug}`;
  return { subject, html, text };
}
