import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Cancellation & Reservation Policy",
  description:
    "Cancellation and refund terms for Kirkland JP Limo Services airport transfers, point-to-point journeys and hourly charters.",
  path: "/cancellation-policy",
});

// Text supplied by the owner (Jay). OWNER_TO_CONFIRM: the 4 to 24 hour window.
export default function CancellationPolicyPage() {
  return (
    <LegalPage
      title="Cancellation & Reservation Policy"
      crumb="Cancellation Policy"
      updated="December 18, 2026"
      showNotice={false}
    >
      <p>
        At {site.name}, every reservation reflects dedicated scheduling, including a staged vehicle,
        route preparation, and an assigned chauffeur committed exclusively to your itinerary. To
        maintain this standard of precision across all bookings, the following cancellation terms
        apply to all airport transfers, point-to-point journeys, and hourly charters:
      </p>

      <h2>24 hours or more before scheduled pickup: full refund (100%)</h2>
      <p>
        Cancellations received at least 24 hours before your scheduled pickup time are eligible for
        a full refund, with no cancellation fee applied.
      </p>

      <h2>Between 4 and 24 hours before scheduled pickup: 50% refund</h2>
      <p>
        Cancellations received less than 24 hours and at least 4 hours before your scheduled pickup
        time will receive a 50% refund of the total reservation fare.
      </p>

      <h2>Less than 4 hours before scheduled pickup and no-shows: non-refundable</h2>
      <p>
        Because your chauffeur and vehicle have already been dispatched or held exclusively for your
        arrival, cancellations made within 4 hours of the scheduled pickup time, as well as
        no-shows, are non-refundable and charged in full.
      </p>

      <h2>Changes and flight delays</h2>
      <p>
        Itinerary adjustments are accommodated whenever availability permits. For commercial and
        private airport arrivals, flight statuses are actively tracked. Standard delays do not count
        as cancellations or no-shows. Please notify our dispatch team directly of any changes to
        your flight number or travel plans as early as possible.
      </p>

      <h2>How to cancel or modify a reservation</h2>
      <p>
        To ensure your request is time-stamped accurately, please notify us directly by phone or
        email at <a href={site.phone.href}>{site.phone.display}</a> or{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
