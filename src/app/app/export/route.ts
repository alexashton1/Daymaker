import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/** Download everything we hold about the signed-in owner, as JSON (GDPR data portability). */
export async function GET() {
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;
  if (!userId) return NextResponse.json({ error: "Not signed in" }, { status: 401 });

  const { data: business } = await supabase.from("businesses").select("*").eq("owner_id", userId).maybeSingle();
  const scope = business?.id ?? "00000000-0000-0000-0000-000000000000";
  const [jobs, reviews, quotes, requests, stats] = await Promise.all([
    supabase.from("jobs").select("*").eq("business_id", scope),
    supabase.from("reviews").select("*").eq("business_id", scope),
    supabase.from("quote_requests").select("*").eq("business_id", scope),
    supabase.from("review_requests").select("created_at, used_at, customer_name, job_id").eq("business_id", scope),
    supabase.from("page_stats").select("*").eq("business_id", scope),
  ]);
  const body = {
    exported_at: new Date().toISOString(),
    account: { id: userId, email: claims?.claims?.email ?? null },
    business,
    jobs: jobs.data ?? [],
    reviews: reviews.data ?? [],
    quote_requests: quotes.data ?? [],
    review_requests: requests.data ?? [],
    page_stats: stats.data ?? [],
  };
  return new NextResponse(JSON.stringify(body, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="daymaker-export.json"`,
      "Cache-Control": "no-store",
    },
  });
}
