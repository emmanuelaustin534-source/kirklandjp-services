import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description:
    "The terms that apply to using the Kirkland JP Services website and booking our services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" crumb="Terms of Service" updated="December 14, 2026">
      <p>
        By using this website or booking with {site.name}, you agree to these terms. They are a
        general template and must be reviewed by the business owner.
      </p>
      <h2>Bookings</h2>
      <p>
        Bookings are made through our online booking page or by request. A booking is confirmed when
        you receive confirmation from us.
      </p>
      <h2>Rates and payment</h2>
      <p>
        Rates are provided on request and confirmed at booking. Payment terms are explained when you
        book or when we send your quote.
      </p>
      <h2>Changes and cancellations</h2>
      <p>
        Please contact us as early as possible if your plans change. Refunds depend on how far ahead
        of your pickup you cancel. See our{" "}
        <a href="/cancellation-policy">Cancellation &amp; Reservation Policy</a> for the full terms.
      </p>
      <h2>Passengers and luggage</h2>
      <p>
        Please choose a vehicle that fits your group and luggage. Tell us in advance about child
        seats or special requests.
      </p>
      <h2>Delays</h2>
      <p>
        Share your flight details so we can plan your pickup. Waiting-time terms are confirmed at
        booking.
      </p>
      <h2>Liability</h2>
      <p>
        We work to provide safe, punctual service. To the extent the law allows, we are not
        responsible for delays or losses outside our reasonable control.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${site.email}`}>{site.email}</a> or call{" "}
        <a href={site.phone.href}>{site.phone.display}</a>.
      </p>
    </LegalPage>
  );
}
