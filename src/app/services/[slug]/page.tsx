import { Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AirportCard } from "@/components/cards/AirportCard";
import { VehicleCard } from "@/components/cards/VehicleCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { PageHero } from "@/components/sections/PageHero";
import { PhotoStrip } from "@/components/sections/PhotoStrip";
import { RelatedRow } from "@/components/sections/RelatedRow";
import { BookButton, CallButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { airports } from "@/data/airports";
import { getFaqs } from "@/data/faqs";
import { fleet } from "@/data/fleet";
import { getService, occasionTypes, services } from "@/data/services";
import { steps } from "@/data/steps";
import { serviceItems } from "@/lib/related";
import { buildMetadata, serviceJsonLd } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const vehicles = fleet.filter((v) => service.vehicles.includes(v.slug));
  const relevantAirports = airports.filter((a) => service.airports.includes(a.slug));
  const isEvents = service.slug === "events-special-occasions";

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
        eyebrow="Service"
        title={service.title}
        highlight={[service.title.split(" ").slice(-1)[0] ?? ""]}
        text={service.summary}
        mediaId={service.videoId}
        actions={
          <>
            <BookButton size="lg" />
            <CallButton size="lg" />
          </>
        }
      />

      <Section tone="ink" labelledBy="about-service">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <SectionHeading id="about-service" eyebrow="Overview" title={`About ${service.title}`} highlight={service.title} text={service.intro} />
              {isEvents && (
                <Reveal className="mt-8">
                  <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold-500">Occasions</p>
                  <ul className="mt-4 flex flex-wrap gap-3">
                    {occasionTypes.map((occasion) => (
                      <li key={occasion} className="rounded-full border border-gold-500/40 px-4 py-2 text-sm text-ivory">
                        {occasion}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-muted">
                    This is an extra use of our{" "}
                    <Link href="/services/private-chauffeur" className="link-underline text-gold-300">
                      Private Chauffeur
                    </Link>{" "}
                    service.
                  </p>
                </Reveal>
              )}
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <Reveal className="rounded-2xl border border-line bg-charcoal p-7">
                <h3 className="text-2xl">Who it is for</h3>
                <ul className="mt-5 space-y-3 text-muted">
                  {service.whoFor.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.08} className="rounded-2xl border border-line bg-charcoal p-7">
                <h3 className="text-2xl">What is included</h3>
                <ul className="mt-5 space-y-3 text-muted">
                  {service.included.map((item) => (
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

      <Section tone="rich" glow="top" labelledBy="service-how">
        <Container>
          <SectionHeading id="service-how" eyebrow="How it works" title="Three simple steps" highlight="steps" />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal as="li" key={step.number} delay={index * 0.08} className="rounded-2xl border border-line bg-charcoal p-7">
                <span className="gold-text font-display text-5xl">{step.number}</span>
                <h3 className="mt-3 text-2xl">{step.title}</h3>
                <p className="mt-2 text-muted">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="ink" labelledBy="service-vehicles">
        <Container>
          <SectionHeading id="service-vehicles" eyebrow="Best vehicles" title="Choose your vehicle" highlight="vehicle" text="Every vehicle comes with a professional chauffeur." />
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {vehicles.map((vehicle, index) => (
              <Reveal as="li" key={vehicle.slug} delay={index * 0.08}>
                <VehicleCard vehicle={vehicle} className="aspect-[4/5]" />
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="rich" labelledBy="service-airports">
        <Container>
          <SectionHeading id="service-airports" eyebrow="Airports" title="Relevant airports" highlight="airports" text="We serve major California airports with punctual pickups." />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relevantAirports.map((airport, index) => (
              <Reveal as="li" key={airport.slug} delay={index * 0.06} className="h-72">
                <AirportCard airport={airport} className="h-full w-full" />
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <div className="pt-20 sm:pt-28 bg-ink">
        <PhotoStrip ids={service.stripIds} />
      </div>

      <FaqSection
        items={getFaqs(service.faqIds)}
        title={`${service.title} questions`}
        highlight="questions"
        tone="rich"
      />

      <RelatedRow
        title="Other services"
        items={serviceItems(services.filter((s) => s.slug !== service.slug).map((s) => s.slug))}
      />
      <CtaBand />
      <JsonLd data={serviceJsonLd(service)} />
    </>
  );
}
