import { Quote } from "lucide-react";
import type { Metadata } from "next";
import { PlayCard } from "@/components/media/PlayCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedRow } from "@/components/sections/RelatedRow";
import { BookButton, LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { site } from "@/data/site";
import { testimonials, videoTestimonial } from "@/data/testimonials";
import { aboutItem, contactItem, serviceItems } from "@/lib/related";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Reviews",
  description:
    "What passengers say about Kirkland JP Limo Services: seamless, professional and always on time.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Reviews" }]}
        eyebrow="Reviews"
        title="Kind words from our passengers"
        highlight={["passengers"]}
        text="Seamless. Professional. On time."
        mediaId="experience-band"
        actions={<BookButton size="lg" />}
      />

      <Section tone="ink" glow="top" labelledBy="reviews-list">
        <Container>
          <h2 id="reviews-list" className="sr-only">
            Customer reviews
          </h2>
          <ul className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal
                as="li"
                key={item.id}
                delay={index * 0.08}
                className="rounded-2xl border border-line bg-charcoal p-8"
              >
                <Quote className="h-9 w-9 text-gold-500" aria-hidden="true" strokeWidth={1.25} />
                <Stars rating={item.rating} className="mt-5" />
                <blockquote className="mt-5 font-display text-2xl leading-snug text-ivory">
                  {item.quote}
                </blockquote>
                <p className="mt-6 text-sm text-muted">
                  <span className="font-medium text-ivory">{item.name}</span>
                  {item.role && <span>, {item.role}</span>}
                </p>
              </Reveal>
            ))}
          </ul>

          {videoTestimonial.enabled && (
            <Reveal className="mx-auto mt-14 max-w-3xl">
              <PlayCard
                posterId="testimonial-poster"
                videoId={videoTestimonial.mediaId}
                title={videoTestimonial.caption}
                className="aspect-video"
              />
              <p className="mt-3 text-center text-sm text-muted">{videoTestimonial.caption}</p>
            </Reveal>
          )}
        </Container>
      </Section>

      <Section tone="rich" labelledBy="leave-review">
        <Container size="narrow">
          <SectionHeading
            id="leave-review"
            eyebrow="Share your experience"
            title="Leave a review"
            highlight="review"
            align="center"
            text="Rode with us? We would love to hear how it went. Send us a few words and we will be glad to read them."
          />
          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <LinkButton href="/contact" size="lg">
              Send feedback
            </LinkButton>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("My review of Kirkland JP Limo Services")}`}
              className="link-underline text-sm font-medium text-gold-300"
            >
              Or email {site.email}
            </a>
          </Reveal>
        </Container>
      </Section>

      <RelatedRow items={[...serviceItems(["airport-transfers"]), aboutItem, contactItem]} />
      <CtaBand />
    </>
  );
}
