"use client";

import { useActionState } from "react";
import { buttonStyles, Field, FormMessage, inputStyles } from "@/components/ui";
import { submitQuote } from "./actions";

export function QuoteForm({ slug }: { slug: string }) {
  const [state, formAction, pending] = useActionState(submitQuote, null);
  if (state?.ok) return <FormMessage state={state} />;
  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="slug" value={slug} />
      <div aria-hidden="true" className="hidden">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <Field label="Your name" htmlFor="q-name">
        <input id="q-name" name="name" required maxLength={80} autoComplete="name" className={inputStyles} />
      </Field>
      <Field label="Phone or email" htmlFor="q-contact">
        <input id="q-contact" name="contact" required maxLength={120} autoComplete="tel" className={inputStyles} />
      </Field>
      <Field label="What do you need? (optional)" htmlFor="q-message">
        <textarea id="q-message" name="message" maxLength={1000} rows={3} className={`${inputStyles} py-3`} />
      </Field>
      <FormMessage state={state} />
      <button className={buttonStyles.primary} disabled={pending}>
        {pending ? "Sending…" : "Send request"}
      </button>
    </form>
  );
}
