import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Kirkland JP Services collects, uses and protects your information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" crumb="Privacy Policy" updated="December 14, 2026">
      <p>
        {site.name} respects your privacy. This page explains what information we collect, why we collect it and how
        we use it.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you send us through our forms: name, email, phone number, trip details and messages.</li>
        <li>Details you give when you book through our booking partner.</li>
        <li>Basic technical information such as browser type, collected by our hosting provider.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To reply to your questions and quote requests.</li>
        <li>To arrange and confirm your transportation.</li>
        <li>To improve our website and services.</li>
      </ul>
      <h2>Sharing</h2>
      <p>
        We do not sell your personal information. We share it only with service providers who help us run the website,
        handle forms or take bookings, and where the law requires it.
      </p>
      <h2>Third-party services</h2>
      <p>
        Our forms are processed by Formspree and online bookings are handled by our booking provider. Each has its own
        privacy policy.
      </p>
      <h2>Your choices</h2>
      <p>
        You can ask us to access, correct or delete the information you sent us. Contact us at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={site.phone.href}>{site.phone.display}</a>.
      </p>
      <h2>Changes</h2>
      <p>We may update this policy from time to time. The date above shows the latest version.</p>
    </LegalPage>
  );
}
