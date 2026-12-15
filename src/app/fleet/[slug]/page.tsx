import { Check, Luggage, Users } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { PhotoGallery } from "@/components/gallery/PhotoGallery";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedRow } from "@/components/sections/RelatedRow";
import { BookButton, LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fleet, getVehicle } from "@/data/fleet";
import { services } from "@/data/services";
import { airportItems, vehicleItems } from "@/lib/related";
import { buildMetadata } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return fleet.map((vehicle) => ({ slug: vehicle.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) return {};
  return buildMetadata({
    title: vehicle.metaTitle,
    description: vehicle.metaDescription,
    path: `/fleet/${vehicle.slug}`,
  });
}

export default async function VehiclePage({ params }: PageProps) {
  const { slug } = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) notFound();

  const suited = services.filter((s) => vehicle.services.includes(s.slug));

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Fleet", href: "/fleet" }, { label: vehicle.name }]}
        eyebrow={vehicle.model}
        title={vehicle.name}
        highlight={[vehicle.name.split(" ").slice(-1)[0] ?? ""]}
        text={vehicle.summary}
        mediaId={vehicle.videoId}
        meta={
          <ul className="flex flex-wrap gap-3 text-sm text-ivory">
            <li className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink/50 px-4 py-2 backdrop-blur">
              <Users className="h-4 w-4 text-gold-300" aria-hidden="true" />
              {vehicle.passengers} Passengers
            </li>
            <li className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink/50 px-4 py-2 backdrop-blur">
              <Luggage className="h-4 w-4 text-gold-300" aria-hidden="true" />
              {vehicle.luggage} Luggage
            </li>
          </ul>
        }
        actions={
          <>
            <BookButton size="lg" />
            <LinkButton href="/book" variant="outline" size="lg">
              Request a quote
            </LinkButton>
          </>
        }
      />

      <Section tone="ink" labelledBy="vehicle-overview">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2">
            <SectionHeading
              id="vehicle-overview"
              eyebrow="Overview"
              title={`Meet the ${vehicle.name}`}
              highlight={vehicle.name}
              text={vehicle.intro}
            />
            <div className="grid gap-6 sm:grid-cols-2">
              <Reveal className="rounded-2xl border border-line bg-charcoal p-7">
                <h3 className="text-2xl">Best for</h3>
                <ul className="mt-5 space-y-3 text-muted">
                  {vehicle.bestFor.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.08} className="rounded-2xl border border-line bg-charcoal p-7">
                <h3 className="text-2xl">Features</h3>
                <ul className="mt-5 space-y-3 text-muted">
                  {vehicle.features.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="rich" glow="top" labelledBy="vehicle-gallery">
        <Container>
          <SectionHeading id="vehicle-gallery" eyebrow="Gallery" title="Take a closer look" highlight="look" />
          <div className="mt-12">
            <PhotoGallery ids={vehicle.galleryIds} />
          </div>
        </Container>
      </Section>

      <Section tone="ink" labelledBy="vehicle-services">
        <Container>
          <SectionHeading
            id="vehicle-services"
            eyebrow="Services"
            title="Services it suits"
            highlight="suits"
            text="Pricing is always a quote. Tell us about your trip and we will reply with the details."
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {suited.map((service, index) => (
              <Reveal as="li" key={service.slug} delay={index * 0.08}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <RelatedRow
        title="Other vehicles"
        items={[
          ...vehicleItems(fleet.filter((v) => v.slug !== vehicle.slug).map((v) => v.slug)),
          ...airportItems(["lax"]),
        ]}
      />
      <CtaBand />
    </>
  );
}
