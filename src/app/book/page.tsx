import type { Metadata } from "next";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { steps } from "@/data/steps";
import { airportItems, faqItem, serviceItems, vehicleItems } from "@/lib/related";
import { buildMetadata } from "@/lib/seo";
import { BookingConsent } from "@/components/forms/BookingConsent";
import { RelatedRow } from "@/components/sections/RelatedRow";

export const metadata: Metadata = buildMetadata({
  title: "Book Your Ride",
  description:
    "Book a luxury chauffeur or airport transfer in California, or request a quote for your trip. Instant confirmation.",
  path: "/book",
});

export default function BookPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Book" }]}
        eyebrow="Book"
        title="Book your ride"
        highlight={["ride"]}
        text="Choose pickup, drop-off, date and vehicle, then receive instant confirmation."
        mediaId="cta-band"
      />

      <Section tone="ink" glow="top" labelledBy="booking-steps">
        <Container>
          <SectionHeading
            id="booking-steps"
            eyebrow="How booking works"
            title="Three simple steps"
            highlight="steps"
          />
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal
                as="li"
                key={step.number}
                delay={index * 0.08}
                className="rounded-2xl border border-line bg-charcoal p-7"
              >
                <span className="gold-text font-display text-5xl">{step.number}</span>
                <h3 className="mt-3 text-2xl">{step.title}</h3>
                <p className="mt-2 text-muted">{step.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-12 flex flex-col items-center gap-4 rounded-3xl border border-gold-500/30 bg-charcoal/70 p-10 text-center">
            <p className="font-display text-3xl sm:text-4xl">Ready when you are</p>
            <p className="max-w-md text-muted">
              Booking opens in a new tab and takes a few minutes.
            </p>
            <BookingConsent />
          </Reveal>
        </Container>
      </Section>

      <Section tone="rich" labelledBy="quote-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading
              id="quote-heading"
              eyebrow="Request a quote"
              title="Need something special?"
              highlight="special"
              text="Tell us about your trip and we will reply with a quote. Pricing is always a quote, so there are no surprises."
            />
            <Reveal className="rounded-3xl border border-line bg-charcoal/70 p-6 sm:p-10">
              <QuoteForm />
            </Reveal>
          </div>
        </Container>
      </Section>

      <RelatedRow
        items={[
          ...vehicleItems(["premium-sedan"]),
          ...serviceItems(["airport-transfers"]),
          ...airportItems(["lax"]),
          faqItem,
        ].slice(0, 3)}
      />
      <CtaBand />
    </>
  );
}
