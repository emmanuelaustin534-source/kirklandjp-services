"use client";

import { useEffect, useRef } from "react";
import { VehicleCard } from "@/components/cards/VehicleCard";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fleet, fleetHeading } from "@/data/fleet";
import { useIsDesktop, useReducedMotion } from "@/lib/env-hooks";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** Desktop: the section pins and the three vehicle panels slide sideways as you scroll. */
function HorizontalFleet() {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionEl = section.current;
    const trackEl = track.current;
    if (!sectionEl || !trackEl) return;

    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, trackEl.scrollWidth - window.innerWidth);
      gsap.to(trackEl, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionEl);

    // Photos and videos can change widths slightly, so measure again once the page has loaded.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={section} className="relative flex h-svh items-center overflow-hidden">
      <div
        ref={track}
        className="flex w-max items-center gap-8 pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] pr-[10vw] will-change-transform"
      >
        <div className="w-[30rem] shrink-0 pr-6">
          <SectionHeading
            id="fleet-heading"
            eyebrow="The Fleet"
            title={fleetHeading.title}
            highlight="Your Way"
            text={fleetHeading.text}
          />
          <p className="mt-8 text-xs uppercase tracking-[0.3em] text-gold-500">Keep scrolling</p>
        </div>
        {fleet.map((vehicle) => (
          <VehicleCard
            key={vehicle.slug}
            vehicle={vehicle}
            size="large"
            className="h-[70svh] w-[68vw] max-w-[60rem] shrink-0"
          />
        ))}
      </div>
    </div>
  );
}

/** Phones, tablets and reduced motion: the vehicles stacked in a simple list. */
function StackedFleet() {
  return (
    <Container className="py-20 sm:py-24">
      <SectionHeading
        id="fleet-heading"
        eyebrow="The Fleet"
        title={fleetHeading.title}
        highlight="Your Way"
        text={fleetHeading.text}
      />
      <ul className="mt-12 grid gap-6 lg:grid-cols-2">
        {fleet.map((vehicle, index) => (
          <Reveal as="li" key={vehicle.slug} delay={index * 0.08}>
            <VehicleCard
              vehicle={vehicle}
              className="aspect-[4/5] sm:aspect-[16/10] lg:aspect-[3/4]"
            />
          </Reveal>
        ))}
      </ul>
    </Container>
  );
}

export function FleetShowcase() {
  const desktop = useIsDesktop();
  const reduced = useReducedMotion();
  const pinned = desktop && !reduced;

  return (
    <section aria-labelledby="fleet-heading" className="grain relative overflow-x-clip bg-ink">
      <div
        aria-hidden="true"
        className="glow-gold pointer-events-none absolute right-0 top-1/2 h-[36rem] w-[36rem] max-w-full -translate-y-1/2 opacity-60"
      />
      <div className="relative z-[2]">{pinned ? <HorizontalFleet /> : <StackedFleet />}</div>
    </section>
  );
}
