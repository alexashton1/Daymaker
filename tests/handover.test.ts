import { afterAll, describe, expect, it, vi } from "vitest";
import { createClient } from "@supabase/supabase-js";

vi.mock("server-only", () => ({}));

const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SECRET_KEY!, {
  auth: { persistSession: false, autoRefreshToken: false },
});
const run = Date.now().toString(36);
const created: string[] = [];

afterAll(async () => {
  for (const id of created) await admin.auth.admin.deleteUser(id);
});

describe("handing a page over to its owner", () => {
  it("moves the page to a new account, and refuses if that account already has a page", async () => {
    const { handOverPage } = await import("@/lib/handover");
    const { data: founder } = await admin.auth.admin.createUser({ email: `founder+${run}@example.com`, email_confirm: true });
    created.push(founder.user!.id);
    const slug = `handover-${run}`;
    await admin.from("businesses").insert({ owner_id: founder.user!.id, slug, name: "Handover test" });

    const result = await handOverPage(admin, slug, `Owner-${run}@Example.com`);
    expect(result).toEqual({ ok: true, email: `owner-${run}@example.com`, slug });
    const { data: ownerId } = await admin.rpc("admin_user_id_by_email", { p_email: `owner-${run}@example.com` });
    created.push(ownerId);
    const { data: b } = await admin.from("businesses").select("owner_id").eq("slug", slug).single();
    expect(b!.owner_id).toBe(ownerId);

    // the founder builds a second page (on a second alias) and tries to give it to the same owner
    const { data: alias } = await admin.auth.admin.createUser({ email: `founder+two-${run}@example.com`, email_confirm: true });
    created.push(alias.user!.id);
    const slug2 = `handover2-${run}`;
    const inserted = await admin.from("businesses").insert({ owner_id: alias.user!.id, slug: slug2, name: "Second" });
    expect(inserted.error).toBeNull();
    const again = await handOverPage(admin, slug2, `owner-${run}@example.com`);
    expect(again).toEqual({ ok: false, error: `That email already has a page (/${slug}). Each account can have one page.` });
  });

  it("rejects bad input", async () => {
    const { handOverPage } = await import("@/lib/handover");
    expect((await handOverPage(admin, "does-not-exist", "a@b.co")).ok).toBe(false);
    expect((await handOverPage(admin, "anything", "not-an-email")).ok).toBe(false);
  });
});
