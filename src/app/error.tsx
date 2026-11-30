"use client";

import { buttonStyles } from "@/components/ui";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-5 py-16">
      <h1 className="font-display text-3xl font-extrabold">Something went wrong</h1>
      <p className="mt-2 text-muted">Sorry about that. Please try again. If it keeps happening, let us know.</p>
      <button type="button" onClick={reset} className={`${buttonStyles.primary} mt-6`}>
        Try again
      </button>
    </main>
  );
}
