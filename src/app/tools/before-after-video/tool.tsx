"use client";

import { useState } from "react";
import Link from "next/link";
import { VideoMaker } from "@/components/video-maker";
import { buttonStyles, Field, inputStyles } from "@/components/ui";

function Picker({ label, value, onChange }: { label: string; value: string | null; onChange: (url: string) => void }) {
  return (
    <label
      className="relative flex aspect-[4/5] cursor-pointer items-end overflow-hidden rounded-2xl border-2 border-dashed border-line bg-white p-2"
      style={value ? { backgroundImage: `url(${value})`, backgroundSize: "cover", backgroundPosition: "center", borderStyle: "solid" } : undefined}
    >
      {!value ? <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-muted">Add {label.toLowerCase()} photo</span> : null}
      <span className="relative rounded-lg bg-white px-2 py-1 text-sm font-bold">{label}</span>
      <input
        type="file"
        accept="image/*"
        className="sr-only"
        aria-label={`${label} photo`}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onChange(URL.createObjectURL(file));
        }}
      />
    </label>
  );
}

export function FreeVideoTool() {
  const [before, setBefore] = useState<string | null>(null);
  const [after, setAfter] = useState<string | null>(null);
  const [title, setTitle] = useState("Driveway clean");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-3">
        <Picker label="Before" value={before} onChange={setBefore} />
        <Picker label="After" value={after} onChange={setAfter} />
      </div>
      <Field label="Headline" htmlFor="t">
        <input id="t" className={inputStyles} maxLength={60} value={title} onChange={(e) => setTitle(e.target.value)} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Business name" htmlFor="n">
          <input id="n" className={inputStyles} maxLength={40} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your business" />
        </Field>
        <Field label="Phone or website" htmlFor="c">
          <input id="c" className={inputStyles} maxLength={40} value={contact} onChange={(e) => setContact(e.target.value)} placeholder="07700 900123" />
        </Field>
      </div>
      {before && after ? (
        <div className="rounded-[var(--radius-card)] bg-white p-5">
          <VideoMaker
            key={`${before}${after}${title}${name}${contact}`}
            before={before}
            after={after}
            title={title || "Before and after"}
            businessName={name || "Your business"}
            pageLink={contact || "Message us for a quote"}
            brandColor="#0E3B43"
            watermark
          />
        </div>
      ) : (
        <p className="rounded-xl bg-white p-4 text-muted">Add both photos to see your video.</p>
      )}
      <div className="rounded-[var(--radius-card)] bg-deep p-6 text-white">
        <p className="font-display text-2xl font-extrabold">Want a page that shows all your jobs?</p>
        <p className="mt-1 text-white/85">Free page with your work, reviews and a quote button. Captions written for you.</p>
        <Link href="/login" className={`${buttonStyles.sun} mt-4`}>
          Get your free page
        </Link>
      </div>
    </div>
  );
}
