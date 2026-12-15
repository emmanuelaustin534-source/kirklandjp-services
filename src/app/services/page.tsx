import type { Metadata } from "next";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedRow } from "@/components/sections/RelatedRow";
import { BookButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { services } from "@/data/services";
import { aboutItem, airportItems, vehicleItems } from "@/lib/related";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Chauffeur Services in California",
  description:
    "Airport transfers, corporate travel, private chauffeur service and event transportation across California.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Services" }]}
        eyebrow="Services"
        title="Services for every journey"
        highlight={["journey"]}
        text="Private transfers to and from major California airports, professional transportation for business clients and luxury hourly service for any occasion."
        mediaId="experience-band"
        actions={<BookButton size="lg" />}
      />
      <Section tone="ink" labelledBy="services-list">
        <Container>
          <h2 id="services-list" className="sr-only">
            All services
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Reveal as="li" key={service.slug} delay={index * 0.08}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>
      <RelatedRow items={[...vehicleItems(), ...airportItems(["lax"]), aboutItem]} />
      <CtaBand />
    </>
  );
}
