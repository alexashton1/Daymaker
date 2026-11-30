import type { Metadata } from "next";
import { createPublicClient } from "@/lib/supabase/public";
import { ReviewForm } from "./review-form";

export const metadata: Metadata = { title: "Leave a review", robots: { index: false } };

type Request = {
  business_name: string;
  business_slug: string;
  google_review_url: string | null;
  brand_color: string;
  job_title: string | null;
  customer_name: string | null;
  used: boolean;
};

export default async function ReviewPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  let request: Request | null = null;
  if (/^[A-Za-z0-9_-]{10,64}$/.test(token)) {
    const { data } = await createPublicClient().rpc("get_review_request", { p_token: token });
    request = ((data as Request[] | null) ?? [])[0] ?? null;
  }

  return (
    <main className="mx-auto w-full max-w-md flex-1 px-5 py-10">
      {!request ? (
        <>
          <h1 className="font-display text-3xl font-extrabold">This link isn&apos;t valid</h1>
          <p className="mt-2 text-muted">It may have expired. Ask the business to send you a new one.</p>
        </>
      ) : request.used ? (
        <>
          <h1 className="font-display text-3xl font-extrabold">Already done. Thank you!</h1>
          <p className="mt-2 text-muted">This review link has been used.</p>
        </>
      ) : (
        <>
          <p className="text-sm font-semibold" style={{ color: request.brand_color }}>
            {request.business_name}
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight">How did we do?</h1>
          <p className="mt-2 text-muted">
            {request.job_title ? `For your ${request.job_title.toLowerCase()}. ` : ""}Your honest review helps a small local business.
          </p>
          <div className="mt-6">
            <ReviewForm
              token={token}
              slug={request.business_slug}
              defaultName={request.customer_name ?? ""}
              businessName={request.business_name}
              googleUrl={request.google_review_url}
            />
          </div>
        </>
      )}
    </main>
  );
}
