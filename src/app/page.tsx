import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { buttonStyles } from "@/components/ui";

function Phone() {
  return (
    <div className="relative mx-auto w-[260px] rounded-[2.2rem] bg-ink p-2.5 shadow-2xl" aria-hidden="true">
      <div className="overflow-hidden rounded-[1.8rem] bg-white">
        <div className="bg-deep px-4 pb-4 pt-6 text-white">
          <p className="font-display text-lg font-extrabold leading-tight">Brightside Exterior Cleaning</p>
          <p className="text-xs text-white/80">Driveways, patios, roofs · Leeds</p>
          <p className="mt-2 text-xs">
            <span className="text-sun">★★★★★</span> 4.9 · 37 reviews
          </p>
          <div className="mt-3 grid grid-cols-2 gap-1.5 text-xs font-bold">
            <span className="rounded-xl bg-sun py-2 text-center text-ink">Get a quote</span>
            <span className="rounded-xl border border-white/50 py-2 text-center">WhatsApp</span>
          </div>
        </div>
        <div className="p-3">
          <p className="text-sm font-extrabold">Latest job</p>
          <div className="relative mt-2 h-36 overflow-hidden rounded-xl">
            <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,#b4ac9c_0_2px,transparent_2px_22px),repeating-linear-gradient(90deg,#b4ac9c_0_2px,transparent_2px_44px)] bg-[#ded7c8]" />
            <div className="absolute inset-y-0 left-0 w-1/2 border-r-[3px] border-white bg-[radial-gradient(circle_at_30%_40%,#4b5a35_0_18%,transparent_19%),repeating-linear-gradient(0deg,#4e4b43_0_2px,transparent_2px_22px),repeating-linear-gradient(90deg,#4e4b43_0_2px,transparent_2px_44px)] bg-[#6c685c]" />
            <span className="absolute left-1.5 top-1.5 rounded bg-ink/85 px-1.5 text-[10px] font-bold text-white">Before</span>
            <span className="absolute right-1.5 top-1.5 rounded bg-white px-1.5 text-[10px] font-bold">After</span>
          </div>
          <p className="mt-2 text-xs leading-snug">Moss-covered block paving brought back to life. Fancy the same for yours?</p>
          <p className="mt-3 rounded-lg bg-mist py-2 text-center text-[10px] font-semibold">Made with DAYMAKER · Get your free page</p>
        </div>
      </div>
    </div>
  );
}

const steps = [
  { n: "1", title: "Snap the before and after", body: "Two photos from the same spot. Straight from your phone, on the job." },
  { n: "2", title: "We do the rest", body: "Your page updates, the caption is written for you, and an 8-second video is ready to post." },
  { n: "3", title: "Share one link", body: "Put it in your Instagram bio, Google profile and WhatsApp. Customers see your work and ask for a quote." },
];

export default async function Home({ searchParams }: { searchParams: Promise<{ ref?: string; deleted?: string }> }) {
  const { ref, deleted } = await searchParams;
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <SiteHeader />
      {deleted ? (
        <p role="status" className="mx-auto mt-2 w-full max-w-5xl rounded-xl bg-white px-5 py-3 text-sm">
          Your account and everything in it has been deleted.
        </p>
      ) : null}
      <main className="flex-1">
        <section className="mx-auto grid w-full max-w-5xl items-center gap-10 px-5 pb-16 pt-8 md:grid-cols-[1.1fr_1fr] md:pt-16">
          <div>
            {ref ? (
              <p className="mb-4 inline-block rounded-full bg-aqua/40 px-3 py-1 text-sm font-semibold">You found us through a DAYMAKER page</p>
            ) : null}
            <h1 className="font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-tight sm:text-6xl">
              Your best work,
              <br />
              <span className="text-deep">winning you customers.</span>
            </h1>
            <p className="mt-5 max-w-xl text-xl leading-relaxed text-muted">
              Snap a before and an after. DAYMAKER turns them into a beautiful page of your work, a ready-to-post video, and real reviews. Free for small service businesses.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/login" className={`${buttonStyles.sun} min-h-14 px-7 text-lg`}>
                Get your free page
              </Link>
              <Link href="/tools/before-after-video" className={`${buttonStyles.ghost} min-h-14 px-6 text-lg`}>
                Make a free video
              </Link>
            </div>
            <p className="mt-4 text-sm text-muted">No card needed. Set up in about 2 minutes.</p>
          </div>
          <Phone />
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto w-full max-w-5xl px-5">
            <h2 className="font-display text-3xl font-extrabold tracking-tight">How it works</h2>
            <ol className="mt-8 grid gap-6 md:grid-cols-3">
              {steps.map((s) => (
                <li key={s.n} className="rounded-[var(--radius-card)] bg-mist p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-deep font-display text-lg font-extrabold text-sun">{s.n}</span>
                  <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-muted">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto w-full max-w-5xl px-5 py-16">
          <h2 className="font-display text-3xl font-extrabold tracking-tight">Built for people who do the work</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              ["Proof beats promises", "Customers trust what they can see. A fresh before and after says more than any advert."],
              ["Fresh reviews, on autopilot", "Send a one-tap review link after each job. Reviews show on your page straight away."],
              ["Posts without the faff", "Every job becomes a short video for Instagram, TikTok and Facebook. No editing."],
              ["Yours to keep", "Download everything any time. Delete your account in one click. We never sell your data."],
            ].map(([t, b]) => (
              <div key={t} className="rounded-[var(--radius-card)] bg-white p-6">
                <h3 className="text-lg font-bold">{t}</h3>
                <p className="mt-2 text-muted">{b}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 rounded-[var(--radius-card)] bg-deep p-8 text-white">
            <h2 className="font-display text-3xl font-extrabold">Free to start. Free to keep.</h2>
            <p className="mt-2 max-w-2xl text-white/85">
              Your page, jobs, reviews and videos are free. Pro is £8 a month for no DAYMAKER branding, watermark-free videos and every job on your page.
            </p>
            <Link href="/login" className={`${buttonStyles.sun} mt-6`}>
              Get your free page
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
