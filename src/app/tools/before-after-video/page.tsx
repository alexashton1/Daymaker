import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { FreeVideoTool } from "./tool";

export const metadata: Metadata = {
  title: "Free before and after video maker",
  description: "Turn two photos into an 8-second before and after video for Instagram Reels, TikTok and YouTube Shorts. Free, no sign-up, works on your phone.",
};

export default function FreeToolPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-8">
        <h1 className="font-display text-4xl font-extrabold tracking-tight">Free before &amp; after video maker</h1>
        <p className="mt-3 text-lg text-muted">
          Pick two photos. Get an 8-second video for Reels, TikTok and Shorts. Free, no sign-up, and your photos never leave your phone.
        </p>
        <div className="mt-8">
          <FreeVideoTool />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
