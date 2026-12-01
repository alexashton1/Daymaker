import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { after } from "next/server";
import { BeforeAfter } from "@/components/before-after";
import { createPublicClient } from "@/lib/supabase/public";
import { photoUrl } from "@/lib/photos";
import { whatsappNumber } from "@/lib/validation";
import { SUPPORT_EMAIL } from "@/lib/env";
import { getPublicPage } from "./data";
import { QuoteForm } from "./quote-form";
import { TrackedLink } from "./tracked-link";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPublicPage(slug);
  if (!page) return { title: "Page not found" };
  const { business, jobs } = page;
  const description = [business.services, business.area].filter(Boolean).join(" · ") || `Recent work by ${business.name}`;
  return {
    title: { absolute: `${business.name}${business.area ? ` · ${business.area}` : ""}` },
    description,
    alternates: { canonical: `/${business.slug}` },
    openGraph: {
      title: business.name,
      description,
      type: "website",
      images: jobs[0] ? [{ url: photoUrl(jobs[0].after_path) }] : undefined,
    },
  };
}

function Stars({ value }: { value: number }) {
  const rounded = Math.round(value);
  return (
    <span className="text-sun" aria-hidden="true">
      {"★".repeat(rounded)}
      <span className="text-white/30">{"★".repeat(5 - rounded)}</span>
    </span>
  );
}

function ago(date: string) {
  const days = Math.floor((Date.now() - new Date(date).getTime()) / 86_400_000);
  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 14) return `${days} days ago`;
  if (days < 60) return `${Math.floor(days / 7)} weeks ago`;
  return new Date(date).toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

export default async function PublicPage({ params }: Props) {
  const { slug } = await params;
  const page = await getPublicPage(slug);
  if (!page) notFound();
  const { business, jobs, reviews } = page;

  after(async () => {
    await createPublicClient().rpc("track_page_event", { p_slug: business.slug, p_kind: "view" });
  });

  const wa = whatsappNumber(business.whatsapp);
  const average = reviews.length ? reviews.reduce((t, r) => t + r.rating, 0) / reviews.length : 0;
  const [latest, ...rest] = jobs;
  const color = business.brand_color;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    description: business.services ?? undefined,
    areaServed: business.area ?? undefined,
    telephone: business.phone ?? undefined,
    image: latest ? photoUrl(latest.after_path) : undefined,
    aggregateRating: reviews.length
      ? { "@type": "AggregateRating", ratingValue: average.toFixed(1), reviewCount: reviews.length }
      : undefined,
  };

  return (
    <div className="min-h-full flex-1 bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="text-white" style={{ background: color }}>
        <div className="mx-auto max-w-2xl px-5 pb-6 pt-8">
          <div className="flex items-center gap-3">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/90 font-display text-2xl font-extrabold" style={{ color }} aria-hidden="true">
              {business.name.slice(0, 1).toUpperCase()}
            </span>
            <div className="min-w-0">
              <h1 className="font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{business.name}</h1>
              {business.services || business.area ? (
                <p className="mt-0.5 text-white/80">{[business.services, business.area].filter(Boolean).join(" · ")}</p>
              ) : null}
            </div>
          </div>
          {reviews.length ? (
            <p className="mt-4 flex items-center gap-2 text-sm">
              <Stars value={average} />
              <b>{average.toFixed(1)}</b>
              <span className="text-white/80">
                · {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
              </span>
              <span className="sr-only">Rated {average.toFixed(1)} out of 5</span>
            </p>
          ) : null}
          <div className="mt-5 grid grid-cols-2 gap-2">
            <a href="#quote" className="flex min-h-12 items-center justify-center rounded-2xl bg-sun px-4 font-extrabold text-ink">
              Get a quote
            </a>
            {wa ? (
              <TrackedLink
                href={`https://wa.me/${wa}?text=${encodeURIComponent(`Hi ${business.name}, I saw your work on your page and I'd like a quote.`)}`}
                slug={business.slug}
                className="flex min-h-12 items-center justify-center rounded-2xl border-[1.5px] border-white/50 px-4 font-bold"
              >
                WhatsApp
              </TrackedLink>
            ) : business.phone ? (
              <TrackedLink href={`tel:${business.phone.replace(/\s/g, "")}`} slug={business.slug} className="flex min-h-12 items-center justify-center rounded-2xl border-[1.5px] border-white/50 px-4 font-bold">
                Call
              </TrackedLink>
            ) : null}
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-2xl flex-col gap-10 px-5 py-8">
        {latest ? (
          <section aria-labelledby="latest-h">
            <div className="flex items-baseline justify-between gap-3">
              <h2 id="latest-h" className="font-display text-2xl font-extrabold">
                Latest job
              </h2>
              <p className="text-sm text-muted">
                {ago(latest.created_at)}
                {latest.location ? ` · ${latest.location}` : ""}
              </p>
            </div>
            <div className="mt-3">
              <BeforeAfter before={photoUrl(latest.before_path)} after={photoUrl(latest.after_path)} alt={latest.title} priority />
            </div>
            <h3 className="mt-3 text-lg font-bold">{latest.title}</h3>
            {latest.caption ? <p className="mt-1 whitespace-pre-line leading-relaxed">{latest.caption}</p> : null}
          </section>
        ) : (
          <p className="rounded-2xl bg-mist p-5 text-muted">New work is on its way. Check back soon.</p>
        )}

        {rest.length ? (
          <section aria-labelledby="more-h">
            <h2 id="more-h" className="font-display text-2xl font-extrabold">
              More work
            </h2>
            <ul className="mt-3 flex flex-col gap-8">
              {rest.map((job) => (
                <li key={job.id}>
                  <BeforeAfter before={photoUrl(job.before_path)} after={photoUrl(job.after_path)} alt={job.title} />
                  <h3 className="mt-2 font-bold">{job.title}</h3>
                  <p className="text-sm text-muted">
                    {ago(job.created_at)}
                    {job.location ? ` · ${job.location}` : ""}
                  </p>
                  {job.caption ? <p className="mt-1 whitespace-pre-line">{job.caption}</p> : null}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {reviews.length ? (
          <section aria-labelledby="reviews-h">
            <h2 id="reviews-h" className="font-display text-2xl font-extrabold">
              What customers say
            </h2>
            <ul className="mt-3 flex flex-col gap-3">
              {reviews.slice(0, 10).map((r) => (
                <li key={r.id} className="rounded-2xl bg-mist p-4">
                  <div className="flex justify-between gap-2 text-sm">
                    <b>{r.author_name}</b>
                    <span className="text-muted">{ago(r.created_at)}</span>
                  </div>
                  <p className="text-sun" aria-label={`${r.rating} out of 5 stars`}>
                    {"★".repeat(r.rating)}
                  </p>
                  <p className="mt-1 leading-relaxed">{r.body}</p>
                </li>
              ))}
            </ul>
            {business.google_review_url ? (
              <p className="mt-3 text-sm text-muted">Reviews collected directly by {business.name}.</p>
            ) : null}
          </section>
        ) : null}

        <section id="quote" aria-labelledby="quote-h" className="scroll-mt-6 rounded-3xl bg-mist p-5">
          <h2 id="quote-h" className="font-display text-2xl font-extrabold">
            Get a free quote
          </h2>
          <p className="mb-4 mt-1 text-muted">Tell {business.name} what you need. They&apos;ll get back to you.</p>
          <QuoteForm slug={business.slug} />
          {business.instagram ? (
            <p className="mt-4 text-sm">
              More on Instagram:{" "}
              <a className="font-semibold text-deep underline" href={`https://instagram.com/${encodeURIComponent(business.instagram)}`} target="_blank" rel="noreferrer">
                @{business.instagram}
              </a>
            </p>
          ) : null}
        </section>

        {business.plan === "free" ? (
          <a
            href={`/api/badge?from=${business.slug}`}
            className="mx-auto flex min-h-12 items-center gap-2 rounded-2xl bg-mist px-5 text-sm font-semibold text-ink hover:bg-line/40"
          >
            <svg width="18" height="18" viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="19" r="6" fill="#ffc145" />
              <path d="M6 25h20" stroke="#0e3b43" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            Made with DAYMAKER · Get your free page
          </a>
        ) : null}
        <p className="text-center text-xs text-muted">
          Photos shared with customers&apos; permission. Want something removed?{" "}
          {SUPPORT_EMAIL ? (
            <>
              <a className="underline" href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`Removal request: ${business.slug}`)}`}>
                Tell us
              </a>
              .
            </>
          ) : (
            <>Ask {business.name} and they&apos;ll take it down.</>
          )}
        </p>
      </main>
    </div>
  );
}
