import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, Logo } from "@/components/ui";
import { isAdminEmail, requireUser } from "@/lib/data";
import { createAdminClient } from "@/lib/supabase/admin";
import { isoTimeDaysAgo } from "@/lib/time";
import { buttonStyles, inputStyles } from "@/components/ui";
import { handOver } from "./actions";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ handed?: string; error?: string }> }) {
  const [user, params] = await Promise.all([requireUser(), searchParams]);
  if (!isAdminEmail(user.email)) notFound();
  const admin = createAdminClient();
  const weekAgo = isoTimeDaysAgo(7);
  const count = async (table: string, since?: string) => {
    let q = admin.from(table).select("*", { count: "exact", head: true });
    if (since) q = q.gte("created_at", since);
    const { count } = await q;
    return count ?? 0;
  };
  const [businesses, newBusinesses, jobs, newJobs, reviews, quotes, recent, stats] = await Promise.all([
    count("businesses"),
    count("businesses", weekAgo),
    count("jobs"),
    count("jobs", weekAgo),
    count("reviews"),
    count("quote_requests"),
    admin.from("businesses").select("slug, name, plan, created_at").order("created_at", { ascending: false }).limit(25),
    admin.from("page_stats").select("views, badge_clicks").gte("day", weekAgo.slice(0, 10)),
  ]);
  const views = (stats.data ?? []).reduce((t, r) => t + r.views, 0);
  const badge = (stats.data ?? []).reduce((t, r) => t + r.badge_clicks, 0);
  const tiles: [string, number][] = [
    ["Pages", businesses],
    ["New pages (7d)", newBusinesses],
    ["Jobs", jobs],
    ["New jobs (7d)", newJobs],
    ["Reviews", reviews],
    ["Quote requests", quotes],
    ["Page views (7d)", views],
    ["Badge clicks (7d)", badge],
  ];
  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-8">
      <Link href="/app">
        <Logo />
      </Link>
      <h1 className="mt-6 font-display text-3xl font-extrabold">Admin</h1>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {tiles.map(([label, value]) => (
          <Card key={label}>
            <p className="text-sm text-muted">{label}</p>
            <p className="font-display text-3xl font-extrabold">{value}</p>
          </Card>
        ))}
      </div>
      <h2 className="mt-8 font-display text-xl font-extrabold">Hand a page over to its owner</h2>
      <Card className="mt-3">
        <p className="text-muted">
          Built a page for someone? Sign up with an alias like you+brightside@gmail.com, build it, then move it to the owner&apos;s email here. They sign in with a code
          sent to that email.
        </p>
        <form action={handOver} className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
          <label className="sr-only" htmlFor="h-slug">
            Page address
          </label>
          <input id="h-slug" name="slug" required placeholder="page address, e.g. brightside" className={inputStyles} />
          <label className="sr-only" htmlFor="h-email">
            Owner email
          </label>
          <input id="h-email" name="email" type="email" required placeholder="owner@email.com" className={inputStyles} />
          <button className={buttonStyles.primary}>Hand over</button>
        </form>
        {params.handed ? (
          <p role="status" className="mt-3 font-medium text-good">
            Done: {params.handed}
          </p>
        ) : null}
        {params.error ? (
          <p role="alert" className="mt-3 font-medium text-bad">
            {params.error}
          </p>
        ) : null}
      </Card>

      <h2 className="mt-8 font-display text-xl font-extrabold">Newest pages</h2>
      <Card className="mt-3 overflow-x-auto p-0">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line">
              <th className="p-3">Business</th>
              <th className="p-3">Plan</th>
              <th className="p-3">Created</th>
            </tr>
          </thead>
          <tbody>
            {(recent.data ?? []).map((b) => (
              <tr key={b.slug} className="border-b border-line/50">
                <td className="p-3">
                  <Link className="font-semibold underline" href={`/${b.slug}`} target="_blank">
                    {b.name}
                  </Link>
                </td>
                <td className="p-3">{b.plan}</td>
                <td className="p-3">{new Date(b.created_at).toLocaleDateString("en-GB")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </main>
  );
}
