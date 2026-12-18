import type { Metadata } from "next";
import { AirportGrid } from "@/components/cards/AirportGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedRow } from "@/components/sections/RelatedRow";
import { BookButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { airportsHeading } from "@/data/airports";
import { serviceItems, vehicleItems } from "@/lib/related";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Airports We Serve in California",
  description:
    "Reliable airport transportation to LAX, Van Nuys, John Wayne, Long Beach, Hollywood Burbank, San Diego and Palm Springs airports.",
  path: "/airports",
});

export default function AirportsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Airports" }]}
        eyebrow="Airports"
        title={airportsHeading.title}
        highlight={["Serve"]}
        text={airportsHeading.text}
        mediaId="airport-ambient"
        actions={<BookButton size="lg" />}
      />
      <Section tone="ink" labelledBy="airports-list">
        <Container>
          <h2 id="airports-list" className="sr-only">
            All airports
          </h2>
          <AirportGrid />
        </Container>
      </Section>
      <RelatedRow
        items={[
          ...serviceItems(["airport-transfers"]),
          ...vehicleItems(["premium-sedan", "luxury-suv"]),
        ]}
      />
      <CtaBand />
    </>
  );
}
