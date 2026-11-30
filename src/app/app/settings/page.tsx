import type { Metadata } from "next";
import Link from "next/link";
import { Card, buttonStyles, inputStyles } from "@/components/ui";
import { requireBusiness, requireUser } from "@/lib/data";
import { siteHost } from "@/lib/env";
import { BusinessForm } from "../business-form";
import { updateBusiness } from "../business-actions";
import { deleteAccount } from "../actions";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ delete?: string }> }) {
  const [{ delete: deleteFlag }, business, user] = await Promise.all([searchParams, requireBusiness(), requireUser()]);
  return (
    <div className="flex flex-col gap-6">
      <Link href="/app" className="inline-flex min-h-11 items-center text-sm font-semibold text-deep">
        ← Dashboard
      </Link>
      <h1 className="font-display text-3xl font-extrabold tracking-tight">Settings</h1>
      <Card>
        <h2 className="mb-4 font-display text-xl font-extrabold">Your page</h2>
        <BusinessForm action={updateBusiness} business={business} submitLabel="Save changes" host={siteHost()} />
      </Card>
      <Card>
        <h2 className="font-display text-xl font-extrabold">Your account</h2>
        <p className="mt-1 text-muted">Signed in as {user.email}</p>
        <p className="mt-1 text-muted">Plan: {business.plan === "pro" ? "Pro" : "Free"}</p>
        <a href="/app/export" download className={`${buttonStyles.ghost} mt-4`}>
          Download all my data
        </a>
      </Card>
      <Card>
        <h2 className="font-display text-xl font-extrabold text-bad">Delete my account</h2>
        <p className="mt-1 text-muted">
          This permanently deletes your page, every job and photo, your reviews and quote requests. It can&apos;t be undone.
        </p>
        <form action={deleteAccount} className="mt-4 flex flex-col gap-3">
          <label htmlFor="confirm" className="text-sm font-semibold">
            Type DELETE to confirm
          </label>
          <input id="confirm" name="confirm" autoComplete="off" className={inputStyles} />
          {deleteFlag === "confirm" ? (
            <p role="alert" className="text-sm font-medium text-bad">
              Type DELETE in capitals to confirm.
            </p>
          ) : null}
          <button type="submit" className={buttonStyles.danger}>
            Delete everything
          </button>
        </form>
      </Card>
    </div>
  );
}
