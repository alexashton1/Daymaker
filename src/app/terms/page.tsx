import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { SUPPORT_EMAIL } from "@/lib/env";

export const metadata: Metadata = { title: "Terms" };

// NOTE FOR THE FOUNDER: have these reviewed before taking payments.
export default function Terms() {
  return (
    <LegalPage title="Terms of use" updated="30 November 2026">
      <p>By using DAYMAKER you agree to these terms. They&apos;re written to be read.</p>
      <h2>Your content</h2>
      <ul>
        <li>You own your photos and words. You give us permission to host and display them on your page and in videos you make.</li>
        <li>Only upload work you did, with your customer&apos;s permission. Don&apos;t show faces, house numbers, number plates or anything private without consent.</li>
        <li>Reviews must be genuine. Don&apos;t write your own, pay for them or offer rewards for them.</li>
      </ul>
      <h2>Fair use</h2>
      <p>No illegal, misleading or offensive content, and no spam. We may remove content or close accounts that break these rules.</p>
      <h2>The service</h2>
      <p>DAYMAKER is provided as it is. We work hard to keep it running and your data safe, but we can&apos;t promise it will never be interrupted. Our liability is limited to the amount you&apos;ve paid us in the last 12 months.</p>
      <h2>Leaving</h2>
      <p>You can download your data and delete your account at any time from Settings.</p>
      {SUPPORT_EMAIL ? (
        <>
          <h2>Contact</h2>
          <p>{SUPPORT_EMAIL}</p>
        </>
      ) : null}
    </LegalPage>
  );
}
