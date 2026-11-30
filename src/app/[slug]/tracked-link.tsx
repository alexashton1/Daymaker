"use client";

import type { ReactNode } from "react";

export function TrackedLink({ href, slug, className, children }: { href: string; slug: string; className?: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className={className}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      onClick={() => {
        try {
          navigator.sendBeacon("/api/track", JSON.stringify({ slug, kind: "quote" }));
        } catch {
          /* ignore */
        }
      }}
    >
      {children}
    </a>
  );
}
