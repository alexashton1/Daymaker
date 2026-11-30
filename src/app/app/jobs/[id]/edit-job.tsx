"use client";

import { useActionState } from "react";
import { buttonStyles, Field, FormMessage, inputStyles } from "@/components/ui";
import { updateJob } from "../actions";

export function EditJob({ job }: { job: { id: string; title: string; caption: string | null; location: string | null } }) {
  const [state, formAction, pending] = useActionState(updateJob, null);
  return (
    <details className="group rounded-[var(--radius-card)] bg-white p-5">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-display text-xl font-extrabold">
        Edit details
        <span className="text-base text-muted group-open:rotate-180" aria-hidden="true">
          ▾
        </span>
      </summary>
      <form action={formAction} className="mt-4 flex flex-col gap-4">
        <input type="hidden" name="id" value={job.id} />
        <Field label="Title" htmlFor="edit-title">
          <input id="edit-title" name="title" required maxLength={80} defaultValue={job.title} className={inputStyles} />
        </Field>
        <Field label="Area" htmlFor="edit-location">
          <input id="edit-location" name="location" maxLength={60} defaultValue={job.location ?? ""} className={inputStyles} />
        </Field>
        <Field label="Caption" htmlFor="edit-caption">
          <textarea id="edit-caption" name="caption" maxLength={600} rows={4} defaultValue={job.caption ?? ""} className={`${inputStyles} py-3 leading-relaxed`} />
        </Field>
        <FormMessage state={state} />
        <button className={buttonStyles.primary} disabled={pending}>
          {pending ? "Saving…" : "Save changes"}
        </button>
      </form>
    </details>
  );
}
