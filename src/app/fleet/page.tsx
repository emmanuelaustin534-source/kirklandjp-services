import type { Metadata } from "next";
import { VehicleCard } from "@/components/cards/VehicleCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedRow } from "@/components/sections/RelatedRow";
import { BookButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { fleet, fleetHeading } from "@/data/fleet";
import { airportItems, serviceItems } from "@/lib/related";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Our Fleet: Sedan, SUV and Sprinter",
  description:
    "Licensed vehicles with professional drivers: Premium Sedan (Mercedes E-Class), Luxury SUV and Executive Sprinter (Mercedes Sprinter).",
  path: "/fleet",
});

export default function FleetPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Fleet" }]}
        eyebrow="The Fleet"
        title={fleetHeading.title}
        highlight={["Way"]}
        text={fleetHeading.text}
        mediaId="fleet-premium-sedan"
        actions={<BookButton size="lg" />}
      />
      <Section tone="ink" labelledBy="fleet-list">
        <Container>
          <h2 id="fleet-list" className="sr-only">
            Vehicles
          </h2>
          <ul className="grid gap-6 lg:grid-cols-3">
            {fleet.map((vehicle, index) => (
              <Reveal as="li" key={vehicle.slug} delay={index * 0.08}>
                <VehicleCard vehicle={vehicle} className="aspect-[4/5]" />
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>
      <RelatedRow items={[...serviceItems(["airport-transfers", "corporate-travel"]), ...airportItems(["lax"])]} />
      <CtaBand />
    </>
  );
}
