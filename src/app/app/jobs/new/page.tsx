import type { Metadata } from "next";
import Link from "next/link";
import { requireBusiness } from "@/lib/data";
import { JobForm } from "./job-form";

export const metadata: Metadata = { title: "Add a job" };

export default async function NewJobPage() {
  const business = await requireBusiness();
  return (
    <div className="mx-auto max-w-xl">
      <Link href="/app" className="inline-flex min-h-11 items-center text-sm font-semibold text-deep">
        ← Dashboard
      </Link>
      <h1 className="font-display text-3xl font-extrabold tracking-tight">Add a job</h1>
      <p className="mt-2 text-muted">Two photos from the same spot work best: one before, one after.</p>
      <div className="mt-6">
        <JobForm businessId={business.id} defaultLocation={business.area ?? ""} />
      </div>
    </div>
  );
}
