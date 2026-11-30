import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, buttonStyles } from "@/components/ui";
import { BeforeAfter } from "@/components/before-after";
import { VideoMaker } from "@/components/video-maker";
import { requireBusiness, type Job } from "@/lib/data";
import { createClient } from "@/lib/supabase/server";
import { photoUrl } from "@/lib/photos";
import { siteHost } from "@/lib/env";
import { deleteJob } from "../../actions";
import { ReviewRequest } from "./review-request";
import { EditJob } from "./edit-job";

export const metadata: Metadata = { title: "Job" };

export default async function JobPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ new?: string }>;
}) {
  const [{ id }, { new: isNew }] = await Promise.all([params, searchParams]);
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const business = await requireBusiness();
  const supabase = await createClient();
  const { data } = await supabase.from("jobs").select("*").eq("id", id).eq("business_id", business.id).maybeSingle();
  if (!data) notFound();
  const job = data as Job;

  return (
    <div className="flex flex-col gap-6">
      <Link href="/app" className="inline-flex min-h-11 items-center text-sm font-semibold text-deep">
        ← Dashboard
      </Link>
      {isNew ? (
        <div className="pop-in rounded-[var(--radius-card)] bg-aqua/40 px-5 py-4">
          <p className="font-display text-xl font-extrabold">Live on your page.</p>
          <p className="mt-1">Now make the video for Instagram or TikTok, and ask your customer for a review.</p>
        </div>
      ) : null}
      <div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">{job.title}</h1>
        {job.location ? <p className="text-muted">{job.location}</p> : null}
      </div>

      <BeforeAfter before={photoUrl(job.before_path)} after={photoUrl(job.after_path)} alt={job.title} priority />
      {job.caption ? <p className="whitespace-pre-line text-lg leading-relaxed">{job.caption}</p> : null}

      <Card>
        <h2 className="font-display text-xl font-extrabold">Your video</h2>
        <p className="mb-4 mt-1 text-muted">An 8-second before and after, sized for Reels, TikTok and Shorts.</p>
        <VideoMaker
          before={photoUrl(job.before_path)}
          after={photoUrl(job.after_path)}
          title={job.title}
          businessName={business.name}
          pageLink={`${siteHost()}/${business.slug}`}
          brandColor={business.brand_color}
          watermark={business.plan === "free"}
        />
      </Card>

      <Card>
        <h2 className="font-display text-xl font-extrabold">Ask for a review</h2>
        <p className="mb-4 mt-1 text-muted">Creates a one-time link for this customer. Their review appears on your page.</p>
        <ReviewRequest jobId={job.id} businessName={business.name} hasGoogle={Boolean(business.google_review_url)} />
      </Card>

      <EditJob job={job} />

      <form action={deleteJob} className="flex justify-end">
        <input type="hidden" name="id" value={job.id} />
        <button className={buttonStyles.danger} type="submit">
          Delete this job
        </button>
      </form>
    </div>
  );
}
