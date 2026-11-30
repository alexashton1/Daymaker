import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { escapeHtml, sendEmail } from "@/lib/email";
import { SITE_URL } from "@/lib/env";
import { isoDaysAgo, isoTimeDaysAgo } from "@/lib/time";

export type WeeklyStats = { views: number; quoteTaps: number; quotes: number; reviews: number; jobsThisWeek: number; jobsTotal: number };

export function weeklyEmail(name: string, slug: string, s: WeeklyStats) {
  const lines: string[] = [];
  if (s.views) lines.push(`${s.views} ${s.views === 1 ? "person" : "people"} looked at your page`);
  if (s.quoteTaps + s.quotes) lines.push(`${s.quoteTaps + s.quotes} tapped to get a quote`);
  if (s.reviews) lines.push(`${s.reviews} new ${s.reviews === 1 ? "review" : "reviews"}`);
  const headline =
    s.jobsTotal === 0
      ? "Your page is waiting for its first job"
      : lines.length
        ? "Here's your week"
        : "A quiet week. Let's change that";
  const nudge =
    s.jobsTotal === 0
      ? "Add your best recent before and after. It takes about a minute, and it's what turns visitors into enquiries."
      : s.jobsThisWeek === 0
        ? "Pages with fresh work get more enquiries. Add this week's best job, and post the video while you're at it."
        : `Nice: you added ${s.jobsThisWeek} ${s.jobsThisWeek === 1 ? "job" : "jobs"} this week. Ask one of those customers for a review.`;
  const list = lines.length
    ? `<ul style="font-size:16px;line-height:1.7;padding-left:20px;margin:0 0 14px">${lines.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul>`
    : "";
  const html = `<div style="font-family:Inter,Arial,sans-serif;max-width:520px;margin:0 auto;padding:28px 22px;color:#0E2A30">
  <p style="font-size:18px;font-weight:800;margin:0 0 18px">daymaker</p>
  <h1 style="font-size:22px;line-height:1.3;margin:0 0 14px">${escapeHtml(headline)}</h1>
  ${list}
  <p style="font-size:16px;line-height:1.5;margin:0">${escapeHtml(nudge)}</p>
  <p style="margin:22px 0 0"><a href="${SITE_URL}/app/jobs/new" style="display:inline-block;background:#FFC145;color:#0E2A30;text-decoration:none;font-weight:800;padding:14px 20px;border-radius:14px">Add a job</a>
  <a href="${SITE_URL}/${slug}" style="display:inline-block;color:#0E3B43;font-weight:700;padding:14px 12px">See my page</a></p>
  <p style="font-size:12px;color:#4F6468;margin:28px 0 0">Weekly summary for ${escapeHtml(name)}. Turn these emails off in Settings.</p>
</div>`;
  const text = `${headline}\n\n${lines.map((l) => `- ${l}`).join("\n")}${lines.length ? "\n\n" : ""}${nudge}\n\nAdd a job: ${SITE_URL}/app/jobs/new\nYour page: ${SITE_URL}/${slug}`;
  return { subject: `${name}: your week on DAYMAKER`, html, text };
}

export async function statsFor(admin: SupabaseClient, businessId: string): Promise<WeeklyStats> {
  const since = isoTimeDaysAgo(7);
  const sinceDay = isoDaysAgo(6);
  const count = async (table: string, recent: boolean) => {
    let q = admin.from(table).select("id", { count: "exact", head: true }).eq("business_id", businessId);
    if (recent) q = q.gte("created_at", since);
    return (await q).count ?? 0;
  };
  const [stats, quotes, reviews, jobsThisWeek, jobsTotal] = await Promise.all([
    admin.from("page_stats").select("views, quote_clicks").eq("business_id", businessId).gte("day", sinceDay),
    count("quote_requests", true),
    count("reviews", true),
    count("jobs", true),
    count("jobs", false),
  ]);
  return {
    views: (stats.data ?? []).reduce((t, r) => t + r.views, 0),
    quoteTaps: (stats.data ?? []).reduce((t, r) => t + r.quote_clicks, 0),
    quotes,
    reviews,
    jobsThisWeek,
    jobsTotal,
  };
}

/** Sends the weekly email to every owner who has emails switched on. */
export async function sendWeeklyEmails(admin: SupabaseClient): Promise<{ sent: number; skipped: number }> {
  let sent = 0;
  let skipped = 0;
  for (let from = 0; ; from += 200) {
    const { data: businesses } = await admin
      .from("businesses")
      .select("id, name, slug, owner_id")
      .eq("notify_owner", true)
      .order("created_at")
      .range(from, from + 199);
    if (!businesses?.length) break;
    for (const b of businesses) {
      const { data } = await admin.auth.admin.getUserById(b.owner_id);
      const email = data?.user?.email;
      if (!email) {
        skipped++;
        continue;
      }
      const result = await sendEmail({ to: email, ...weeklyEmail(b.name, b.slug, await statsFor(admin, b.id)) });
      if (result.sent) sent++;
      else skipped++;
    }
    if (businesses.length < 200) break;
  }
  return { sent, skipped };
}
