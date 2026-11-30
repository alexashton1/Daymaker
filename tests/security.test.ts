/**
 * Data isolation tests. They run against the LOCAL Supabase stack (`npm run db:start`)
 * and prove that one business can never read or change another business's data,
 * and that the public can only do what the public page needs.
 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set. Run \`npm run db:start\` and copy its keys into .env.local`);
  return value;
}
const URL = required("NEXT_PUBLIC_SUPABASE_URL");
const PUBLISHABLE = required("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY");
const SECRET = required("SUPABASE_SECRET_KEY");
const opts = { auth: { persistSession: false, autoRefreshToken: false } };

const admin = createClient(URL, SECRET, opts);
const anon = createClient(URL, PUBLISHABLE, opts);
const run = Date.now().toString(36);

type Owner = { client: SupabaseClient; userId: string; businessId: string; slug: string };

async function makeOwner(tag: string): Promise<Owner> {
  const email = `sec-${tag}-${run}@example.com`;
  const password = `pw-${run}-${tag}-Long!`;
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) throw error;
  const client = createClient(URL, PUBLISHABLE, opts);
  const { error: signInError } = await client.auth.signInWithPassword({ email, password });
  if (signInError) throw signInError;
  const slug = `sec-${tag}-${run}`;
  const { data: b, error: bErr } = await client
    .from("businesses")
    .insert({ owner_id: data.user.id, slug, name: `Business ${tag}` })
    .select("id")
    .single();
  if (bErr) throw bErr;
  return { client, userId: data.user.id, businessId: b.id, slug };
}

let a: Owner;
let b: Owner;
let jobA: string;

beforeAll(async () => {
  a = await makeOwner("a");
  b = await makeOwner("b");
  const path = `${a.businessId}/photo.jpg`;
  const up = await a.client.storage.from("job-photos").upload(path, new Blob([new Uint8Array([255, 216, 255])], { type: "image/jpeg" }));
  expect(up.error).toBeNull();
  const { data, error } = await a.client
    .from("jobs")
    .insert({ business_id: a.businessId, title: "Patio", before_path: path, after_path: path, consent_confirmed: true })
    .select("id")
    .single();
  expect(error).toBeNull();
  jobA = data!.id;
  const { error: qErr } = await anon.rpc("submit_quote_request", { p_slug: a.slug, p_name: "Gareth", p_contact: "07700 900456", p_message: "Hi" });
  expect(qErr).toBeNull();
});

afterAll(async () => {
  for (const o of [a, b]) {
    if (!o) continue;
    const { data } = await admin.storage.from("job-photos").list(o.businessId);
    if (data?.length) await admin.storage.from("job-photos").remove(data.map((f) => `${o.businessId}/${f.name}`));
    await admin.auth.admin.deleteUser(o.userId);
  }
});

describe("business isolation", () => {
  it("B cannot see A's private rows", async () => {
    const quotes = await b.client.from("quote_requests").select("*").eq("business_id", a.businessId);
    expect(quotes.data).toEqual([]);
    const own = await b.client.from("businesses").select("id");
    expect(own.data?.map((r) => r.id)).toEqual([b.businessId]);
  });

  it("B cannot edit or delete A's business, jobs or reviews", async () => {
    const upd = await b.client.from("businesses").update({ name: "Hacked" }).eq("id", a.businessId).select();
    expect(upd.data ?? []).toEqual([]);
    const del = await b.client.from("jobs").delete().eq("id", jobA).select();
    expect(del.data ?? []).toEqual([]);
    const check = await admin.from("businesses").select("name").eq("id", a.businessId).single();
    expect(check.data?.name).toBe("Business a");
    const job = await admin.from("jobs").select("id").eq("id", jobA).maybeSingle();
    expect(job.data?.id).toBe(jobA);
  });

  it("B cannot add a job to A's business", async () => {
    const { error } = await b.client.from("jobs").insert({
      business_id: a.businessId,
      title: "Fake",
      before_path: `${a.businessId}/x.jpg`,
      after_path: `${a.businessId}/x.jpg`,
      consent_confirmed: true,
    });
    expect(error).not.toBeNull();
  });

  it("B cannot upload into, or delete from, A's photo folder", async () => {
    const up = await b.client.storage.from("job-photos").upload(`${a.businessId}/evil.jpg`, new Blob([new Uint8Array([1])], { type: "image/jpeg" }));
    expect(up.error).not.toBeNull();
    await b.client.storage.from("job-photos").remove([`${a.businessId}/photo.jpg`]);
    const still = await admin.storage.from("job-photos").list(a.businessId);
    expect(still.data?.some((f) => f.name === "photo.jpg")).toBe(true);
  });

  it("a job cannot point at photos in someone else's folder", async () => {
    const { error } = await b.client.from("jobs").insert({
      business_id: b.businessId,
      title: "Stolen photos",
      before_path: `${a.businessId}/photo.jpg`,
      after_path: `${a.businessId}/photo.jpg`,
      consent_confirmed: true,
    });
    expect(error).not.toBeNull();
  });

  it("B cannot create a review link for A, or a second business", async () => {
    const rr = await b.client.from("review_requests").insert({ business_id: a.businessId });
    expect(rr.error).not.toBeNull();
    const second = await b.client.from("businesses").insert({ owner_id: b.userId, slug: `sec-b2-${run}`, name: "Second" });
    expect(second.error).not.toBeNull();
  });

  it("owners cannot upgrade themselves to Pro", async () => {
    const res = await a.client.from("businesses").update({ plan: "pro" }).eq("id", a.businessId);
    expect(res.error).not.toBeNull();
    const plan = await admin.from("businesses").select("plan").eq("id", a.businessId).single();
    expect(plan.data?.plan).toBe("free");
  });
});

describe("billing fields", () => {
  it("owners cannot change their own billing fields", async () => {
    const res = await a.client.from("businesses").update({ stripe_customer_id: "cus_fake", subscription_status: "active" }).eq("id", a.businessId);
    expect(res.error).not.toBeNull();
  });
  it("the public cannot see billing fields or Stripe events", async () => {
    const cols = await anon.from("businesses").select("stripe_customer_id").eq("slug", a.slug);
    expect(cols.error).not.toBeNull();
    const events = await anon.from("stripe_events").select("*");
    expect(events.data ?? []).toEqual([]);
    const ownerView = await a.client.from("stripe_events").select("*");
    expect(ownerView.data ?? []).toEqual([]);
  });
});

describe("public (signed-out) access", () => {
  it("can read public pages and jobs", async () => {
    const biz = await anon.from("businesses").select("name").eq("slug", a.slug).single();
    expect(biz.data?.name).toBe("Business a");
    const jobs = await anon.from("jobs").select("id").eq("business_id", a.businessId);
    expect(jobs.data?.length).toBe(1);
  });

  it("cannot see owner ids, quote requests, review links or stats", async () => {
    const owner = await anon.from("businesses").select("owner_id").eq("slug", a.slug);
    expect(owner.error).not.toBeNull();
    for (const table of ["quote_requests", "review_requests", "page_stats"]) {
      const res = await anon.from(table).select("*");
      expect(res.data ?? []).toEqual([]);
    }
  });

  it("cannot write directly to any table", async () => {
    const job = await anon.from("jobs").insert({ business_id: a.businessId, title: "x", before_path: "a/b", after_path: "a/b", consent_confirmed: true });
    expect(job.error).not.toBeNull();
    const review = await anon.from("reviews").insert({ business_id: a.businessId, author_name: "Fake", rating: 5, body: "Fake review" });
    expect(review.error).not.toBeNull();
  });

  it("can only post a review with a valid, unused link", async () => {
    const bad = await anon.rpc("submit_review", { p_token: "not-a-real-token", p_author: "X", p_rating: 5, p_body: "Great" });
    expect(bad.error).not.toBeNull();
    const { data: rr } = await a.client.from("review_requests").insert({ business_id: a.businessId, job_id: jobA }).select("token").single();
    const ok = await anon.rpc("submit_review", { p_token: rr!.token, p_author: "Priya", p_rating: 5, p_body: "Brilliant job" });
    expect(ok.error).toBeNull();
    const again = await anon.rpc("submit_review", { p_token: rr!.token, p_author: "Priya", p_rating: 1, p_body: "Second go" });
    expect(again.error).not.toBeNull();
    const visible = await anon.from("reviews").select("author_name").eq("business_id", a.businessId);
    expect(visible.data).toEqual([{ author_name: "Priya" }]);
  });

  it("hidden reviews are not public", async () => {
    await a.client.from("reviews").update({ hidden: true }).eq("business_id", a.businessId);
    const visible = await anon.from("reviews").select("id").eq("business_id", a.businessId);
    expect(visible.data).toEqual([]);
  });
});
