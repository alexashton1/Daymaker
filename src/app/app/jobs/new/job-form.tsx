"use client";

import { useActionState, useId, useState, useTransition } from "react";
import { createClient } from "@/lib/supabase/browser";
import { resizeImage } from "@/lib/image-resize";
import { buttonStyles, cx, Field, FormMessage, inputStyles } from "@/components/ui";
import { createJob, suggestCaption } from "../actions";

type Photo = { path: string; preview: string } | null;

function PhotoSlot({
  label,
  businessId,
  photo,
  onChange,
}: {
  label: "Before" | "After";
  businessId: string;
  photo: Photo;
  onChange: (p: Photo) => void;
}) {
  const id = useId();
  const [status, setStatus] = useState<"idle" | "uploading" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setStatus("error");
      setMessage("That isn't a photo");
      return;
    }
    setStatus("uploading");
    setMessage(null);
    try {
      const blob = await resizeImage(file);
      const path = `${businessId}/${crypto.randomUUID()}.jpg`;
      const supabase = createClient();
      const { error } = await supabase.storage.from("job-photos").upload(path, blob, { contentType: "image/jpeg", upsert: false });
      if (error) throw error;
      onChange({ path, preview: URL.createObjectURL(blob) });
      setStatus("idle");
    } catch {
      setStatus("error");
      setMessage("Upload failed. Check your connection and try again.");
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className={cx(
          "relative flex aspect-[4/5] cursor-pointer items-end overflow-hidden rounded-2xl border-2 border-dashed border-line bg-white p-2",
          photo && "border-solid border-transparent",
        )}
        style={photo ? { backgroundImage: `url(${photo.preview})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
      >
        {!photo ? (
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M4 8h3l2-3h6l2 3h3v11H4z" />
              <circle cx="12" cy="13" r="3.5" />
            </svg>
            <span className="text-sm font-semibold">{status === "uploading" ? "Uploading…" : `Add ${label.toLowerCase()} photo`}</span>
          </span>
        ) : null}
        <span className="relative rounded-lg bg-white px-2 py-1 text-sm font-bold">{photo ? `${label} ✓` : label}</span>
        <input
          id={id}
          type="file"
          accept="image/*"
          className="sr-only"
          aria-label={`${label} photo`}
          onChange={(e) => handleFile(e.target.files?.[0])}
          disabled={status === "uploading"}
        />
      </label>
      {message ? (
        <p className="text-sm font-medium text-bad" role="alert">
          {message}
        </p>
      ) : null}
    </div>
  );
}

const TITLES = ["Driveway clean", "Patio clean", "Roof moss removal", "Car valet", "Garden tidy", "Deck restore"];

export function JobForm({ businessId, defaultLocation }: { businessId: string; defaultLocation: string }) {
  const [state, formAction, pending] = useActionState(createJob, null);
  const [before, setBefore] = useState<Photo>(null);
  const [after, setAfter] = useState<Photo>(null);
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState(defaultLocation);
  const [notes, setNotes] = useState("");
  const [caption, setCaption] = useState("");
  const [captionNote, setCaptionNote] = useState<string | null>(null);
  const [writing, startWriting] = useTransition();
  const ready = Boolean(before && after);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-3">
        <PhotoSlot label="Before" businessId={businessId} photo={before} onChange={setBefore} />
        <PhotoSlot label="After" businessId={businessId} photo={after} onChange={setAfter} />
      </div>
      <input type="hidden" name="before_path" value={before?.path ?? ""} />
      <input type="hidden" name="after_path" value={after?.path ?? ""} />

      <Field label="What was the job?" htmlFor="title">
        <input id="title" name="title" required maxLength={80} className={inputStyles} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Driveway clean" />
      </Field>
      <div className="-mt-2 flex flex-wrap gap-2">
        {TITLES.map((t) => (
          <button key={t} type="button" onClick={() => setTitle(t)} className="min-h-9 rounded-full border-[1.5px] border-line bg-white px-3 text-sm font-medium hover:border-ink">
            {t}
          </button>
        ))}
      </div>

      <Field label="Where?" htmlFor="location" hint="Just the area, never the customer's address">
        <input id="location" name="location" maxLength={60} className={inputStyles} value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Headingley" />
      </Field>

      <Field label="Anything worth mentioning? (optional)" htmlFor="notes" hint="e.g. 4 hours, soft wash, re-sanded the joints">
        <input id="notes" maxLength={400} className={inputStyles} value={notes} onChange={(e) => setNotes(e.target.value)} />
      </Field>

      <div className="flex flex-col gap-2">
        <div className="flex items-end justify-between gap-2">
          <label htmlFor="caption" className="text-sm font-semibold">
            Caption
          </label>
          <button
            type="button"
            disabled={!ready || writing}
            className="min-h-11 rounded-xl bg-aqua/30 px-4 text-sm font-bold text-deep hover:bg-aqua/50 disabled:opacity-50"
            onClick={() =>
              startWriting(async () => {
                setCaptionNote(null);
                const result = await suggestCaption({
                  before_path: before!.path,
                  after_path: after!.path,
                  title,
                  location,
                  notes,
                });
                setCaption(result.caption);
                setCaptionNote(result.source === "ai" ? "Written from your photos. Check it and edit anything." : "Here's a starting point. Edit it to sound like you.");
              })
            }
          >
            {writing ? "Writing…" : "Write it for me"}
          </button>
        </div>
        <textarea
          id="caption"
          name="caption"
          maxLength={600}
          rows={4}
          className={`${inputStyles} py-3 leading-relaxed`}
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder={ready ? "Tap “Write it for me”, or write your own" : "Add both photos first, then we can write this for you"}
        />
        {captionNote ? <p className="text-sm text-muted">{captionNote}</p> : null}
      </div>

      <label className="flex items-start gap-3 rounded-xl bg-white p-4">
        <input type="checkbox" name="consent" required className="mt-1 h-5 w-5 accent-deep" />
        <span className="text-sm">
          My customer is happy for these photos to be shared, and they don&apos;t show faces, house numbers or number plates.
        </span>
      </label>

      <FormMessage state={state} />
      <button type="submit" className={`${buttonStyles.primary} min-h-14 text-lg`} disabled={pending || !ready}>
        {pending ? "Publishing…" : "Publish to my page"}
      </button>
    </form>
  );
}
