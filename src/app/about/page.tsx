import { Clock, Sparkles, UserRoundCheck } from "lucide-react";
import type { Metadata } from "next";
import { PlayCard } from "@/components/media/PlayCard";
import { MediaSlot } from "@/components/media/MediaSlot";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedRow } from "@/components/sections/RelatedRow";
import { BookButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MaskReveal } from "@/components/ui/MaskReveal";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";
import { airportItems, contactItem, reviewsItem, serviceItems } from "@/lib/related";
import { brandFilmJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "Kirkland JP Services provides premium airport transfers and private chauffeur service across California. Punctual, polished and professional.",
  path: "/about",
});

// OWNER_TO_CONFIRM: mission, promise and "what to expect" are developer-written (SUGGESTED).
const promise = [
  { icon: Clock, title: "Punctual", text: "Your driver arrives on time and ensures a smooth journey." },
  { icon: Sparkles, title: "Polished", text: "Clean, licensed vehicles and a calm, refined ride." },
  { icon: UserRoundCheck, title: "Professional", text: "Courteous chauffeurs who know the way." },
];

const expect = [
  "You receive instant confirmation when you book.",
  "Your chauffeur arrives on time and helps with your bags.",
  "You travel in a clean, licensed vehicle.",
  "You arrive calm and ready for what is next.",
]; // OWNER_TO_CONFIRM

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "About" }]}
        eyebrow="About us"
        title="Luxury travel with comfort and class"
        highlight={["comfort", "class"]}
        text="Kirkland JP Services provides premium airport transfers and private chauffeur service with professional drivers, luxury vehicles, and dependable service for every ride."
        mediaId="about-1"
        actions={<BookButton size="lg" />}
      />

      <Section tone="ink" labelledBy="film-heading">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                id="film-heading"
                eyebrow="Our film"
                title="Watch our story"
                highlight="story"
                text="A short film about how we travel with our guests."
              />
            </div>
            <Reveal>
              <PlayCard posterId="brand-film-poster" videoId="brand-film" title="Kirkland JP Services brand film" className="aspect-video" />
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="rich" glow="top" labelledBy="mission-heading">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2">
            <SectionHeading
              id="mission-heading"
              eyebrow="Our mission"
              title="Make every ride calm, elegant and on time"
              highlight="on time"
              text="We want every guest to start and finish a journey without stress. That means a professional chauffeur, a clean vehicle and a pickup you can count on."
            />
            <MaskReveal className="aspect-[4/3] rounded-2xl border border-line">
              <MediaSlot id="about-2" overlay="soft" className="h-full w-full" sizes="(min-width: 1024px) 50vw, 100vw" />
            </MaskReveal>
          </div>
        </Container>
      </Section>

      <Section tone="ink" labelledBy="promise-heading">
        <Container>
          <SectionHeading id="promise-heading" eyebrow="Our promise" title="Punctual. Polished. Professional." highlight="Professional." align="center" />
          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {promise.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 0.08} className="rounded-2xl border border-line bg-charcoal p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/40 text-gold-300">
                  <item.icon className="h-5 w-5" aria-hidden="true" strokeWidth={1.5} />
                </span>
                <h3 className="mt-6 text-3xl">{item.title}</h3>
                <p className="mt-2 text-muted">{item.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="rich" labelledBy="expect-heading">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <MaskReveal className="aspect-[4/5] rounded-2xl border border-line">
              <MediaSlot id="about-3" overlay="soft" className="h-full w-full" sizes="(min-width: 1024px) 50vw, 100vw" />
            </MaskReveal>
            <div>
              <SectionHeading id="expect-heading" eyebrow="On the day" title="What to expect" highlight="expect" />
              <ul className="mt-8 space-y-4">
                {expect.map((item, index) => (
                  <Reveal as="li" key={item} delay={index * 0.07} className="flex gap-4 text-muted">
                    <span className="gold-text font-display text-2xl leading-none">0{index + 1}</span>
                    {item}
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="ink" labelledBy="area-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <SectionHeading id="area-heading" eyebrow="Service area" title="All of California" highlight="California" text={site.serviceArea} />
            <Reveal className="rounded-2xl border border-dashed border-gold-500/40 bg-charcoal/60 p-8">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold-500">Placeholder: owner story</p>
              <p className="mt-4 text-muted">
                {/* OWNER_TO_CONFIRM: replace with the owner's own story, or remove this block. Nothing is invented here. */}
                Add the owner&apos;s story here: who founded the company, why, and what they care about. This block is
                a placeholder until the client provides the wording.
              </p>
              <p className="mt-6 text-xs font-medium uppercase tracking-[0.25em] text-gold-500">Placeholder: team</p>
              <p className="mt-4 text-muted">
                Add chauffeur names and photos here once the client confirms them.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      <RelatedRow items={[...serviceItems(["airport-transfers", "private-chauffeur"]), ...airportItems(["lax"]), reviewsItem, contactItem].slice(0, 3)} />
      <CtaBand />
      <JsonLd data={brandFilmJsonLd()} />
    </>
  );
}
