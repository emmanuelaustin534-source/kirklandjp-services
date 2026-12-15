import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

/** Three large service cards plus a link to Events and Special Occasions. */
export function ServicesSection() {
  const main = services.filter((s) => !s.suggested);
  const events = services.find((s) => s.slug === "events-special-occasions");

  return (
    <Section tone="rich" glow="top" labelledBy="services-heading">
      <Container>
        <SectionHeading
          id="services-heading"
          eyebrow="Services"
          title="Travel, the way it should feel"
          highlight="feel"
          text="Private transfers, business travel and luxury hourly service, all with a professional chauffeur."
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {main.map((service, index) => (
            <Reveal as="li" key={service.slug} delay={index * 0.1}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </ul>
        {events && (
          <Reveal className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-charcoal/70 p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold-500">Also available</p>
              <h3 className="mt-2 text-3xl">{events.title}</h3>
              <p className="mt-1 text-muted">{events.summary}</p>
            </div>
            <Link
              href={`/services/${events.slug}`}
              className="link-underline inline-flex items-center gap-2 whitespace-nowrap text-sm font-medium text-gold-300"
            >
              Explore events
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        )}
      </Container>
    </Section>
  );
}
