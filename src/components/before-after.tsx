"use client";

import { useId, useState } from "react";

/** Accessible before/after comparison. Drag the slider (or use arrow keys) to reveal. */
export function BeforeAfter({
  before,
  after,
  alt,
  priority,
}: {
  before: string;
  after: string;
  alt: string;
  priority?: boolean;
}) {
  const [pos, setPos] = useState(50);
  const id = useId();
  return (
    <div className="select-none">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-line">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={after} alt={`After: ${alt}`} className="absolute inset-0 h-full w-full object-cover" loading={priority ? "eager" : "lazy"} draggable={false} />
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={before} alt={`Before: ${alt}`} className="absolute inset-0 h-full w-full object-cover" loading={priority ? "eager" : "lazy"} draggable={false} />
        </div>
        <div className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white shadow" style={{ left: `${pos}%` }}>
          <span className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-md" aria-hidden="true">
            ⇆
          </span>
        </div>
        <span className="absolute left-2 top-2 rounded-lg bg-ink/85 px-2 py-1 text-xs font-bold text-white">Before</span>
        <span className="absolute right-2 top-2 rounded-lg bg-white px-2 py-1 text-xs font-bold text-ink">After</span>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Drag to compare before and after"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
}
