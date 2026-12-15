import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AirportCard } from "@/components/cards/AirportCard";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { VehicleCard } from "@/components/cards/VehicleCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedRow } from "@/components/sections/RelatedRow";
import { BookButton, CallButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { airportPickupSteps, airports, getAirport } from "@/data/airports";
import { getFaqs } from "@/data/faqs";
import { fleet } from "@/data/fleet";
import { services } from "@/data/services";
import { airportItems } from "@/lib/related";
import { buildMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return airports.map((airport) => ({ slug: airport.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const airport = getAirport(slug);
  if (!airport) return {};
  return buildMetadata({
    title: airport.metaTitle,
    description: airport.metaDescription,
    path: `/airports/${airport.slug}`,
  });
}

export default async function AirportPage({ params }: PageProps) {
  const { slug } = await params;
  const airport = getAirport(slug);
  if (!airport) notFound();

  const neighbours = airport.neighbours
    .map((s) => getAirport(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Airports", href: "/airports" }, { label: `${airport.name} (${airport.code})` }]}
        eyebrow={airport.code}
        title={airport.name}
        highlight={[airport.name.split(" ")[0] ?? ""]}
        text={airport.intro}
        mediaId={airport.photoId}
        actions={
          <>
            <BookButton size="lg" />
            <CallButton size="lg" />
          </>
        }
      />

      <Section tone="ink" labelledBy="pickup-heading">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading
                id="pickup-heading"
                eyebrow={airport.code}
                title="How pickups work at this airport"
                highlight="pickups"
                text="We keep it simple. Share your details and your chauffeur confirms the meeting point with you before you land."
              />
              <ol className="mt-10 space-y-5">
                {airportPickupSteps.map((step, index) => (
                  <Reveal as="li" key={step} delay={index * 0.08} className="flex gap-5">
                    <span className="gold-text font-display text-4xl leading-none">0{index + 1}</span>
                    <p className="pt-1 text-muted">{step}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
            <Reveal delay={0.1} className="rounded-2xl border border-line bg-charcoal p-8">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold-500">Popular destinations</p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {airport.destinations.map((place) => (
                  <li key={place} className="flex items-center gap-3 text-ivory">
                    <span aria-hidden="true" className="h-px w-6 bg-gold-500" />
                    {place}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="rich" glow="top" labelledBy="airport-services">
        <Container>
          <SectionHeading
            id="airport-services"
            eyebrow="Services"
            title={`Services at ${airport.code}`}
            highlight={airport.code}
            text="Every service is available on this route."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
              <Reveal as="li" key={service.slug} delay={index * 0.07}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="ink" labelledBy="airport-fleet">
        <Container>
          <SectionHeading
            id="airport-fleet"
            eyebrow="Fleet"
            title="Choose your vehicle"
            highlight="vehicle"
            text="Licensed vehicles. Professional drivers. Premium service."
          />
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {fleet.map((vehicle, index) => (
              <Reveal as="li" key={vehicle.slug} delay={index * 0.08}>
                <VehicleCard vehicle={vehicle} className="aspect-[4/5]" />
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="rich" labelledBy="airport-neighbours">
        <Container>
          <SectionHeading
            id="airport-neighbours"
            eyebrow="Nearby"
            title="Neighbouring airports"
            highlight="airports"
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {neighbours.map((neighbour, index) => (
              <Reveal as="li" key={neighbour.slug} delay={index * 0.07} className="h-72">
                <AirportCard airport={neighbour} className="h-full w-full" />
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <FaqSection
        items={getFaqs(["which-airports", "flight-number", "flight-delays", "passengers-luggage"])}
        title={`${airport.code} questions`}
        highlight="questions"
        tone="ink"
      />

      <RelatedRow
        title="More airports"
        items={airportItems(airports.filter((a) => a.slug !== airport.slug).slice(0, 3).map((a) => a.slug))}
      />
      <CtaBand />
    </>
  );
}
