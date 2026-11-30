import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buttonStyles, Card } from "@/components/ui";
import { CopyButton } from "@/components/copy-button";
import { requireBusiness, type Job, type Review } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";
import { SITE_URL, siteHost } from "@/lib/env";
import { photoUrl } from "@/lib/photos";
import { markQuoteSeen, setReviewHidden } from "./actions";
import { isoDaysAgo, isWithinDays } from "@/lib/time";

export const metadata: Metadata = { title: "Dashboard" };

type Quote = { id: string; name: string; contact: string; message: string | null; seen: boolean; created_at: string };

function since(date: string) {
  const days = Math.floor((Date.now() - new Date(date).getTime()) / 86_400_000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 30) return `${days} days ago`;
  return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  const { welcome } = await searchParams;
  const business = await requireBusiness();
  const supabase = await createClient();
  const weekAgo = isoDaysAgo(6);

  const [jobsRes, statsRes, quotesRes, reviewsRes, allViewsRes, requestsRes] = await Promise.all([
    supabase.from("jobs").select("*").eq("business_id", business.id).order("created_at", { ascending: false }),
    supabase.from("page_stats").select("views, quote_clicks").eq("business_id", business.id).gte("day", weekAgo),
    supabase.from("quote_requests").select("*").eq("business_id", business.id).order("created_at", { ascending: false }).limit(20),
    supabase.from("reviews").select("*").eq("business_id", business.id).order("created_at", { ascending: false }).limit(20),
    supabase.from("page_stats").select("views").eq("business_id", business.id).gt("views", 0).limit(1),
    supabase.from("review_requests").select("token", { count: "exact", head: true }).eq("business_id", business.id),
  ]);
  const jobs = (jobsRes.data ?? []) as Job[];
  const quotes = (quotesRes.data ?? []) as Quote[];
  const reviews = (reviewsRes.data ?? []) as Review[];
  const views = (statsRes.data ?? []).reduce((t, r) => t + r.views, 0);
  const quoteTaps = (statsRes.data ?? []).reduce((t, r) => t + r.quote_clicks, 0) + quotes.filter((q) => isWithinDays(q.created_at, 7)).length;
  const pageUrl = `${SITE_URL}/${business.slug}`;
  const checklist = [
    { done: true, label: "Create your page" },
    { done: jobs.length > 0, label: "Add your first before and after", href: "/app/jobs/new" },
    { done: jobs.length >= 3, label: "Add 3 jobs (pages with 3+ jobs look established)", href: "/app/jobs/new" },
    { done: (allViewsRes.data ?? []).length > 0, label: "Put your link in your Instagram bio and Google profile" },
    { done: (requestsRes.count ?? 0) > 0 || reviews.length > 0, label: "Ask a happy customer for a review", href: jobs[0] ? `/app/jobs/${jobs[0].id}` : undefined },
  ];
  const doneCount = checklist.filter((c) => c.done).length;

  return (
    <div className="flex flex-col gap-6">
      {welcome ? (
        <div className="pop-in rounded-[var(--radius-card)] bg-sun px-5 py-4">
          <p className="font-display text-xl font-extrabold">Your page is live.</p>
          <p className="mt-1">Now add your best recent job. It takes about a minute.</p>
        </div>
      ) : null}

      <div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">{business.name}</h1>
        <p className="mt-1 text-muted">{jobs.length === 0 ? "Let's get your first job on your page." : "Here's how your page is doing."}</p>
      </div>

      {doneCount < checklist.length ? (
        <Card>
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-display text-xl font-extrabold">Get your page working</h2>
            <span className="text-sm font-semibold text-muted">
              {doneCount} of {checklist.length}
            </span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-mist" aria-hidden="true">
            <div className="h-2 rounded-full bg-sun transition-all" style={{ width: `${(doneCount / checklist.length) * 100}%` }} />
          </div>
          <ul className="mt-4 flex flex-col gap-1">
            {checklist.map((item) => (
              <li key={item.label} className="flex items-center gap-3">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${item.done ? "bg-good text-white" : "border-2 border-line"}`}
                  aria-hidden="true"
                >
                  {item.done ? "✓" : ""}
                </span>
                {item.href && !item.done ? (
                  <Link href={item.href} className="flex min-h-11 items-center font-semibold text-deep underline underline-offset-4">
                    {item.label}
                  </Link>
                ) : (
                  <span className={`flex min-h-11 items-center ${item.done ? "text-muted line-through" : "font-semibold"}`}>{item.label}</span>
                )}
                <span className="sr-only">{item.done ? "(done)" : "(to do)"}</span>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-[var(--radius-card)] bg-deep p-4 text-white">
          <p className="text-sm text-aqua">Page views, last 7 days</p>
          <p className="font-display text-4xl font-extrabold">{views}</p>
        </div>
        <div className="rounded-[var(--radius-card)] bg-deep p-4 text-white">
          <p className="text-sm text-aqua">Quote taps, last 7 days</p>
          <p className="font-display text-4xl font-extrabold text-sun">{quoteTaps}</p>
        </div>
      </div>

      <Card className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm text-muted">Your link. Put it in your Instagram bio, Google profile and WhatsApp.</p>
          <p className="truncate text-lg font-bold">
            {siteHost()}/{business.slug}
          </p>
        </div>
        <div className="flex gap-2">
          <CopyButton text={pageUrl} label="Copy link" />
          <Link href={`/${business.slug}`} target="_blank" className="flex min-h-11 items-center rounded-xl px-4 text-sm font-bold text-deep hover:bg-mist">
            View
          </Link>
        </div>
      </Card>

      <Link href="/app/jobs/new" className={`${buttonStyles.sun} min-h-14 text-lg`}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
        Add a job
      </Link>

      <section aria-labelledby="jobs-h">
        <h2 id="jobs-h" className="font-display text-xl font-extrabold">
          On your page ({jobs.length})
        </h2>
        {jobs.length === 0 ? (
          <Card className="mt-3 text-muted">No jobs yet. Your first before and after will appear here and on your page.</Card>
        ) : (
          <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {jobs.map((job) => (
              <li key={job.id}>
                <Link href={`/app/jobs/${job.id}`} className="group block overflow-hidden rounded-2xl bg-white shadow-sm">
                  <div className="relative aspect-square">
                    <Image src={photoUrl(job.after_path)} alt={`After: ${job.title}`} fill sizes="(max-width: 640px) 50vw, 240px" className="object-cover transition group-hover:scale-[1.02]" />
                  </div>
                  <p className="truncate px-3 py-2 text-sm font-semibold">{job.title}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="quotes-h">
        <h2 id="quotes-h" className="font-display text-xl font-extrabold">
          Quote requests
        </h2>
        {quotes.length === 0 ? (
          <Card className="mt-3 text-muted">When someone asks for a quote on your page, it shows up here.</Card>
        ) : (
          <ul className="mt-3 flex flex-col gap-3">
            {quotes.map((q) => (
              <li key={q.id}>
                <Card className={q.seen ? "opacity-70" : ""}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-bold">
                        {q.name} {q.seen ? null : <span className="ml-1 rounded-full bg-sun px-2 py-0.5 text-xs">New</span>}
                      </p>
                      <p className="break-words text-sm">{q.contact}</p>
                      {q.message ? <p className="mt-2 whitespace-pre-line break-words">{q.message}</p> : null}
                      <p className="mt-2 text-xs text-muted">{since(q.created_at)}</p>
                    </div>
                    {q.seen ? null : (
                      <form action={markQuoteSeen}>
                        <input type="hidden" name="id" value={q.id} />
                        <button className="min-h-11 rounded-xl px-3 text-sm font-semibold text-deep hover:bg-mist">Mark done</button>
                      </form>
                    )}
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="reviews-h">
        <h2 id="reviews-h" className="font-display text-xl font-extrabold">
          Reviews
        </h2>
        {reviews.length === 0 ? (
          <Card className="mt-3 text-muted">Open a job and tap &ldquo;Ask for a review&rdquo; to send your customer a review link.</Card>
        ) : (
          <ul className="mt-3 flex flex-col gap-3">
            {reviews.map((r) => (
              <li key={r.id}>
                <Card className={r.hidden ? "opacity-60" : ""}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-bold">
                        {r.author_name} <span className="text-sun" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}</span>
                      </p>
                      <p className="mt-1">{r.body}</p>
                      <p className="mt-2 text-xs text-muted">
                        {since(r.created_at)}
                        {r.hidden ? " · hidden from your page" : ""}
                      </p>
                    </div>
                    <form action={setReviewHidden}>
                      <input type="hidden" name="id" value={r.id} />
                      <input type="hidden" name="hidden" value={r.hidden ? "false" : "true"} />
                      <button className="min-h-11 rounded-xl px-3 text-sm font-semibold text-deep hover:bg-mist">{r.hidden ? "Show" : "Hide"}</button>
                    </form>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
