import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export const buttonStyles = {
  primary:
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-deep px-5 text-base font-bold text-white transition hover:bg-ink disabled:opacity-60",
  sun: "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-sun px-5 text-base font-extrabold text-ink transition hover:brightness-95 disabled:opacity-60",
  ghost:
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border-[1.5px] border-line bg-white px-5 text-base font-semibold text-ink transition hover:border-ink disabled:opacity-60",
  danger:
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border-[1.5px] border-bad/40 bg-white px-5 text-base font-semibold text-bad transition hover:border-bad disabled:opacity-60",
};

export function Logo({ className, light }: { className?: string; light?: boolean }) {
  return (
    <span className={cx("inline-flex items-center gap-2 font-display text-xl font-extrabold tracking-tight", className)}>
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill={light ? "#7fe6e0" : "#0e3b43"} />
        <circle cx="16" cy="19" r="6" fill="#ffc145" />
        <path d="M6 25h20" stroke={light ? "#0e3b43" : "#7fe6e0"} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M16 6v3M8.5 9.5l2 2M23.5 9.5l-2 2" stroke="#ffc145" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      daymaker
    </span>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("rounded-[var(--radius-card)] bg-white p-5 shadow-[0_1px_2px_rgba(14,42,48,.06),0_8px_24px_rgba(14,42,48,.06)]", className)}>{children}</div>;
}

export function Field({
  label,
  hint,
  error,
  children,
  htmlFor,
}: {
  label: string;
  hint?: string;
  error?: string | null;
  children: ReactNode;
  htmlFor: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {hint && !error ? <p className="text-sm text-muted">{hint}</p> : null}
      {error ? (
        <p className="text-sm font-medium text-bad" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const inputStyles =
  "min-h-12 w-full rounded-xl border-[1.5px] border-line bg-white px-3.5 text-base text-ink placeholder:text-muted/70 focus:border-deep focus:outline-none";

export function TextLink(props: ComponentProps<typeof Link>) {
  return <Link {...props} className={cx("font-semibold text-deep underline underline-offset-4 hover:text-ink", props.className)} />;
}

export function FormMessage({ state }: { state: { error?: string | null; ok?: string | null } | null }) {
  if (!state) return null;
  if (state.error)
    return (
      <p role="alert" className="rounded-xl bg-bad/10 px-4 py-3 text-sm font-medium text-bad">
        {state.error}
      </p>
    );
  if (state.ok)
    return (
      <p role="status" className="rounded-xl bg-good/10 px-4 py-3 text-sm font-medium text-good">
        {state.ok}
      </p>
    );
  return null;
}
