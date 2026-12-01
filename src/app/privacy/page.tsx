import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { OPERATOR_NAME, SUPPORT_EMAIL } from "@/lib/env";

export const metadata: Metadata = { title: "Privacy policy" };

// Before public launch, UK GDPR requires naming who runs the service and how to contact them:
// set NEXT_PUBLIC_OPERATOR_NAME and NEXT_PUBLIC_SUPPORT_EMAIL (a business name and a business email are enough).
export default function Privacy() {
  return (
    <LegalPage title="Privacy policy" updated="30 November 2026">
      <p>This explains what DAYMAKER collects, why, and your rights. In short: we collect as little as we can, we never sell data, and you can download or delete everything at any time.</p>
      <h2>Who we are</h2>
      <p>
        DAYMAKER{OPERATOR_NAME ? ` is run by ${OPERATOR_NAME}` : ""}.{SUPPORT_EMAIL ? ` Contact us at ${SUPPORT_EMAIL}.` : ""}
      </p>
      <h2>Business owners (our users)</h2>
      <ul>
        <li>Your email address, to sign you in.</li>
        <li>The business details you add (name, area, contact numbers, links), which are shown on your public page.</li>
        <li>The photos, captions, review requests and quote requests on your account.</li>
        <li>Simple page counts (views and button taps). We don&apos;t use advertising cookies.</li>
      </ul>
      <p>Legal basis: to provide the service you signed up for (contract), and our legitimate interest in keeping it secure.</p>
      <h2>Customers of those businesses</h2>
      <p>
        If you leave a review or ask for a quote, we store what you type (your name, contact details, message or review) for that business. The business is responsible for how it uses your details; we process them on its behalf. Photos are published by the business, which confirms it has the customer&apos;s permission. To have something removed, ask the business{SUPPORT_EMAIL ? ` or email ${SUPPORT_EMAIL}` : ""}.
      </p>
      <h2>Who we share data with</h2>
      <ul>
        <li>Supabase (database, sign-in and photo storage).</li>
        <li>Vercel (website hosting).</li>
        <li>Anthropic (only if you tap &ldquo;Write it for me&rdquo;: the two photos and your notes are sent to write a caption. Anthropic does not use API data to train its models by default).</li>
      </ul>
      <h2>How long we keep it</h2>
      <p>For as long as your account is open. When you delete your account, we delete your page, photos, reviews and quote requests straight away; backups expire within 30 days.</p>
      <h2>Your rights</h2>
      <p>You can access, download (Settings → Download all my data), correct or delete your data, and object to processing. You can also complain to the Information Commissioner&apos;s Office (ico.org.uk).</p>
    </LegalPage>
  );
}
