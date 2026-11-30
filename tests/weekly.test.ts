import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { createClient } from "@supabase/supabase-js";

vi.mock("server-only", () => ({}));

const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const run = Date.now().toString(36);
let userId = "";
let businessId = "";

beforeAll(async () => {
  const { data } = await admin.auth.admin.createUser({ email: `weekly-${run}@example.com`, email_confirm: true });
  userId = data.user!.id;
  const { data: b } = await admin.from("businesses").insert({ owner_id: userId, slug: `weekly-${run}`, name: "Weekly test" }).select("id").single();
  businessId = b!.id;
});
afterAll(async () => {
  await admin.auth.admin.deleteUser(userId);
});

describe("weekly email", () => {
  it("nudges owners with no jobs to add their first", async () => {
    const { weeklyEmail } = await import("@/lib/weekly");
    const email = weeklyEmail("Bright", "bright", { views: 0, quoteTaps: 0, quotes: 0, reviews: 0, jobsThisWeek: 0, jobsTotal: 0 });
    expect(email.html).toContain("waiting for its first job");
  });

  it("summarises an active week", async () => {
    const { weeklyEmail } = await import("@/lib/weekly");
    const email = weeklyEmail("Bright", "bright", { views: 41, quoteTaps: 2, quotes: 1, reviews: 1, jobsThisWeek: 2, jobsTotal: 9 });
    expect(email.text).toContain("41 people looked at your page");
    expect(email.text).toContain("3 tapped to get a quote");
    expect(email.text).toContain("1 new review");
  });

  it("counts this week's activity from the database", async () => {
    const { statsFor } = await import("@/lib/weekly");
    await admin.from("page_stats").insert({ business_id: businessId, views: 12, quote_clicks: 2 });
    await admin.rpc("submit_quote_request", { p_slug: `weekly-${run}`, p_name: "Ann", p_contact: "07700 900000", p_message: null });
    expect(await statsFor(admin, businessId)).toMatchObject({ views: 12, quoteTaps: 2, quotes: 1, jobsTotal: 0 });
  });

  it("the cron route refuses requests without the secret", async () => {
    process.env.CRON_SECRET = "test-cron-secret";
    const { GET } = await import("@/app/api/cron/weekly/route");
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const res = await GET(new Request("http://localhost/api/cron/weekly", { headers: { authorization: "Bearer wrong" } }) as any);
    expect(res.status).toBe(401);
  });
});
