"use client";

import { useActionState, useState } from "react";
import { buttonStyles, Field, FormMessage, inputStyles } from "@/components/ui";
import { submitReview } from "./actions";

export function ReviewForm({
  token,
  slug,
  defaultName,
  businessName,
  googleUrl,
}: {
  token: string;
  slug: string;
  defaultName: string;
  businessName: string;
  googleUrl: string | null;
}) {
  const [state, formAction, pending] = useActionState(submitReview, null);
  const [rating, setRating] = useState(0);

  if (state?.done) {
    return (
      <div className="pop-in flex flex-col gap-4">
        <p className="font-display text-2xl font-extrabold">Thank you!</p>
        <p>Your review is now on {businessName}&apos;s page.</p>
        {googleUrl ? (
          <>
            <p className="text-muted">Got 30 more seconds? Posting the same words on Google helps them even more.</p>
            <a href={googleUrl} target="_blank" rel="noreferrer" className={buttonStyles.primary}>
              Also review on Google
            </a>
          </>
        ) : null}
      </div>
    );
  }

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <input type="hidden" name="token" value={token} />
      <input type="hidden" name="slug" value={slug} />
      <fieldset>
        <legend className="text-sm font-semibold">Your rating</legend>
        <div className="mt-2 flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="cursor-pointer">
              <input type="radio" name="rating" value={n} className="peer sr-only" checked={rating === n} onChange={() => setRating(n)} required />
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-xl text-3xl peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-sun ${n <= rating ? "text-sun" : "text-line"}`}
                aria-hidden="true"
              >
                ★
              </span>
              <span className="sr-only">
                {n} {n === 1 ? "star" : "stars"}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <Field label="Your review" htmlFor="body">
        <textarea id="body" name="body" required maxLength={800} rows={4} className={`${inputStyles} py-3`} placeholder="What was the job, and how did it go?" />
      </Field>
      <Field label="Your name, as shown on the review" htmlFor="author" hint="First name and initial is fine">
        <input id="author" name="author" required maxLength={60} className={inputStyles} defaultValue={defaultName} autoComplete="given-name" />
      </Field>
      <FormMessage state={state} />
      <button className={buttonStyles.primary} disabled={pending}>
        {pending ? "Posting…" : "Post my review"}
      </button>
    </form>
  );
}
