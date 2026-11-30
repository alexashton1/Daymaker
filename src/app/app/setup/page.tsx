import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getMyBusiness } from "@/lib/data";
import { siteHost } from "@/lib/env";
import { BusinessForm } from "../business-form";
import { createBusiness } from "../business-actions";

export const metadata: Metadata = { title: "Set up your page" };

export default async function SetupPage() {
  if (await getMyBusiness()) redirect("/app");
  return (
    <div className="mx-auto max-w-xl">
      <p className="text-sm font-semibold text-muted">Step 1 of 2</p>
      <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight">Tell us about your business</h1>
      <p className="mt-2 text-muted">This is what customers will see on your page. You can change it any time.</p>
      <div className="mt-6">
        <BusinessForm action={createBusiness} submitLabel="Create my page" host={siteHost()} />
      </div>
    </div>
  );
}
