"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { PlayCard } from "@/components/media/PlayCard";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { testimonials, videoTestimonial } from "@/data/testimonials";
import { useReducedMotion } from "@/lib/env-hooks";
import { cn } from "@/lib/utils";

/** Quote slider (autoplay, paused for reduced motion) plus an optional video testimonial slot. */
export function Testimonials() {
  const reduced = useReducedMotion();
  const plugins = useMemo(
    () =>
      reduced ? [] : [Autoplay({ delay: 6500, stopOnInteraction: true, stopOnMouseEnter: true })],
    [reduced],
  );
  const [viewport, api] = useEmblaCarousel({ loop: true, align: "start" }, plugins);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelected(api.selectedScrollSnap());
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  const prev = useCallback(() => api?.scrollPrev(), [api]);
  const next = useCallback(() => api?.scrollNext(), [api]);

  return (
    <Section tone="ink" glow="center" labelledBy="testimonials-heading">
      <Container>
        <SectionHeading
          id="testimonials-heading"
          eyebrow="Reviews"
          title="Kind words from our passengers"
          highlight="passengers"
          align="center"
        />

        <div
          className={cn(
            "mx-auto mt-14 grid items-center gap-10",
            videoTestimonial.enabled
              ? "max-w-6xl lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]"
              : "max-w-3xl",
          )}
        >
          <Reveal className="min-w-0">
            <div className="relative min-w-0 rounded-3xl border border-line bg-charcoal p-8 sm:p-12">
              <Quote className="h-12 w-12 text-gold-500" aria-hidden="true" strokeWidth={1.25} />
              <div
                ref={viewport}
                className="mt-6 min-w-0 overflow-hidden"
                aria-roledescription="carousel"
                aria-label="Customer reviews"
              >
                <div className="flex">
                  {testimonials.map((item, index) => (
                    <figure
                      key={item.id}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${index + 1} of ${testimonials.length}`}
                      className="min-w-0 flex-[0_0_100%] pr-6"
                    >
                      <Stars rating={item.rating} />
                      <blockquote className="mt-5 font-display text-3xl leading-snug text-ivory sm:text-4xl">
                        {item.quote}
                      </blockquote>
                      <figcaption className="mt-6 text-sm text-muted">
                        <span className="font-medium text-ivory">{item.name}</span>
                        {item.role && <span>, {item.role}</span>}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between">
                <div className="flex gap-2" role="group" aria-label="Choose a review">
                  {testimonials.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => api?.scrollTo(index)}
                      aria-label={`Show review ${index + 1}`}
                      aria-current={selected === index}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-500",
                        selected === index
                          ? "w-10 bg-gold-500"
                          : "w-4 bg-white/20 hover:bg-white/40",
                      )}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous review"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ivory transition hover:border-gold-500 hover:text-gold-300"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next review"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ivory transition hover:border-gold-500 hover:text-gold-300"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {videoTestimonial.enabled && (
            <Reveal delay={0.1} className="min-w-0">
              <PlayCard
                posterId="testimonial-poster"
                videoId={videoTestimonial.mediaId}
                title={videoTestimonial.caption}
                className="aspect-video"
              />
              <p className="mt-3 text-center text-sm text-muted">{videoTestimonial.caption}</p>
            </Reveal>
          )}
        </div>
      </Container>
    </Section>
  );
}
