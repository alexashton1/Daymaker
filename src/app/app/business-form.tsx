"use client";

import { useActionState, useState } from "react";
import { buttonStyles, Field, FormMessage, inputStyles } from "@/components/ui";
import type { FormState } from "./business-actions";
import type { Business } from "@/lib/data";

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
    .replace(/-+$/g, "");
}

const COLOURS = ["#0E3B43", "#1D4ED8", "#7C2D12", "#166534", "#6B21A8", "#111827"];

export function BusinessForm({
  action,
  business,
  submitLabel,
  host,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  business?: Business;
  submitLabel: string;
  host: string;
}) {
  const [state, formAction, pending] = useActionState(action, null);
  const [name, setName] = useState(business?.name ?? "");
  const [slug, setSlug] = useState(business?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(business));
  const [colour, setColour] = useState(business?.brand_color ?? COLOURS[0]);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <Field label="Business name" htmlFor="name">
        <input
          id="name"
          name="name"
          required
          maxLength={80}
          className={inputStyles}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (!slugTouched) setSlug(slugify(e.target.value));
          }}
          placeholder="Brightside Exterior Cleaning"
        />
      </Field>
      <Field label="Your page address" htmlFor="slug" hint={`${host}/${slug || "your-business"}`}>
        <input
          id="slug"
          name="slug"
          required
          maxLength={40}
          className={inputStyles}
          value={slug}
          onChange={(e) => {
            setSlugTouched(true);
            setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""));
          }}
          placeholder="brightside"
        />
      </Field>
      <Field label="What you do" htmlFor="services" hint="A few words, e.g. Driveways, patios and roof cleaning">
        <input id="services" name="services" maxLength={120} className={inputStyles} defaultValue={business?.services ?? ""} />
      </Field>
      <Field label="Area you cover" htmlFor="area" hint="e.g. Leeds and surrounding villages">
        <input id="area" name="area" maxLength={80} className={inputStyles} defaultValue={business?.area ?? ""} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="WhatsApp number" htmlFor="whatsapp" hint="Customers tap to message you">
          <input id="whatsapp" name="whatsapp" type="tel" maxLength={30} className={inputStyles} defaultValue={business?.whatsapp ?? ""} placeholder="07700 900123" />
        </Field>
        <Field label="Phone number" htmlFor="phone" hint="Optional">
          <input id="phone" name="phone" type="tel" maxLength={30} className={inputStyles} defaultValue={business?.phone ?? ""} />
        </Field>
      </div>
      <Field label="Instagram username" htmlFor="instagram" hint="Optional">
        <input id="instagram" name="instagram" maxLength={60} className={inputStyles} defaultValue={business?.instagram ?? ""} placeholder="@brightsidecleaning" />
      </Field>
      <Field
        label="Google review link"
        htmlFor="google_review_url"
        hint="Optional. In Google Business Profile, choose 'Ask for reviews' and copy the link."
      >
        <input id="google_review_url" name="google_review_url" type="url" maxLength={500} className={inputStyles} defaultValue={business?.google_review_url ?? ""} placeholder="https://g.page/r/..." />
      </Field>
      <fieldset className="flex flex-col gap-2">
        <legend className="text-sm font-semibold">Page colour</legend>
        <div className="flex flex-wrap gap-2">
          {COLOURS.map((c) => (
            <label key={c} className="cursor-pointer">
              <input type="radio" name="brand_color" value={c} checked={colour === c} onChange={() => setColour(c)} className="peer sr-only" />
              <span
                className="block h-11 w-11 rounded-xl border-2 border-transparent peer-checked:border-ink peer-focus-visible:outline peer-focus-visible:outline-3 peer-focus-visible:outline-sun"
                style={{ background: c }}
              >
                <span className="sr-only">{c}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <FormMessage state={state} />
      <button type="submit" className={buttonStyles.primary} disabled={pending}>
        {pending ? "Saving…" : submitLabel}
      </button>
    </form>
  );
}
