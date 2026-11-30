"use client";

import { useActionState, useState } from "react";
import { buttonStyles, Field, FormMessage, inputStyles } from "@/components/ui";
import { CopyButton } from "@/components/copy-button";
import { createReviewRequest } from "../../actions";

export function ReviewRequest({ jobId, businessName }: { jobId: string; businessName: string; hasGoogle: boolean }) {
  const [state, formAction, pending] = useActionState(createReviewRequest, null);
  const [name, setName] = useState("");
  const link = state?.token ? `${window.location.origin}/r/${state.token}` : null;
  const message = link
    ? `Hi${name ? ` ${name.split(" ")[0]}` : ""}, thanks for choosing ${businessName}! If you're happy with the job, would you mind leaving a quick review? It really helps a small business: ${link}`
    : "";

  if (link) {
    return (
      <div className="flex flex-col gap-3">
        <p className="rounded-xl bg-mist p-4 text-sm leading-relaxed">{message}</p>
        <a className={buttonStyles.primary} href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">
          Send on WhatsApp
        </a>
        <a className={buttonStyles.ghost} href={`sms:?&body=${encodeURIComponent(message)}`}>
          Send as a text
        </a>
        <CopyButton text={message} label="Copy message" className="min-h-12" />
        <p className="text-xs text-muted">The link works once and expires after 90 days. It never includes an incentive: reviews must be genuine.</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <input type="hidden" name="job_id" value={jobId} />
      <Field label="Customer's first name (optional)" htmlFor="customer_name">
        <input id="customer_name" name="customer_name" maxLength={60} className={inputStyles} value={name} onChange={(e) => setName(e.target.value)} />
      </Field>
      <FormMessage state={state?.error ? { error: state.error } : null} />
      <button className={buttonStyles.primary} disabled={pending}>
        {pending ? "Creating link…" : "Create review link"}
      </button>
    </form>
  );
}
