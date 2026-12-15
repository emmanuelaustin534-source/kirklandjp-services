"use client";

import { useEffect, useRef, useState } from "react";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { steps } from "@/data/steps";
import { useIsDesktop, useReducedMotion } from "@/lib/env-hooks";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** Desktop: pinned section. The step text on the left and the media frame on the right change as you scroll. */
function PinnedSteps() {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = root.current;
    const progress = bar.current;
    if (!el || !progress) return;

    const ctx = gsap.context(() => {
      const end = () => `+=${Math.round(window.innerHeight * 2.4)}`;
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          setActive(Math.min(steps.length - 1, Math.floor(self.progress * steps.length)));
        },
      });
      gsap.fromTo(
        progress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: { trigger: el, start: "top top", end, scrub: true, invalidateOnRefresh: true },
        },
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative h-svh overflow-hidden">
      <Container className="grid h-full items-center gap-16 lg:grid-cols-2" size="wide">
        <div>
          <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-gold-500">
            <span aria-hidden="true" className="hairline inline-block h-px w-10" />
            How It Works
          </p>
          <h2 id="how-heading" className="text-5xl xl:text-6xl">
            Three simple <span className="gold-text gold-sheen">steps</span>
          </h2>

          <div className="relative mt-12 pl-8">
            <span aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-px bg-line" />
            <div ref={bar} aria-hidden="true" className="bg-gold-gradient absolute bottom-0 left-0 top-0 w-px origin-top" />
            <ol className="space-y-10">
              {steps.map((step, index) => (
                <li
                  key={step.number}
                  aria-current={active === index ? "step" : undefined}
                  className={cn("transition-all duration-700", active === index ? "opacity-100" : "opacity-35")}
                >
                  <span className="gold-text font-display text-5xl">{step.number}</span>
                  <h3 className="mt-2 text-3xl">{step.title}</h3>
                  <p className="mt-2 max-w-md text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="relative aspect-[4/5] max-h-[78svh] w-full overflow-hidden rounded-3xl border border-gold-500/25 shadow-2xl shadow-black/60 xl:aspect-[5/6]">
          {steps.map((step, index) => (
            <div
              key={step.mediaId}
              aria-hidden={active !== index}
              className={cn(
                "absolute inset-0 transition-opacity duration-1000",
                active === index ? "opacity-100" : "opacity-0",
              )}
            >
              <MediaSlot
                id={step.mediaId}
                overlay="soft"
                paused={active !== index}
                className="absolute inset-0"
                sizes="50vw"
              />
            </div>
          ))}
          <div className="pointer-events-none absolute bottom-5 left-5 z-[3] rounded-full border border-gold-500/40 bg-ink/60 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-gold-300 backdrop-blur">
            Step {steps[active]?.number}
          </div>
        </div>
      </Container>
    </div>
  );
}

/** Phones, tablets and reduced motion: the three steps stacked, each with its own clip or photo. */
function StackedSteps() {
  return (
    <Container className="py-20 sm:py-24">
      <SectionHeading id="how-heading" eyebrow="How It Works" title="Three simple steps" highlight="steps" />
      <ol className="mt-12 grid gap-12 md:grid-cols-3 md:gap-6 lg:gap-8">
        {steps.map((step, index) => (
          <Reveal as="li" key={step.number} delay={index * 0.08}>
            <MediaSlot
              id={step.mediaId}
              overlay="soft"
              className="aspect-[4/3] rounded-2xl border border-line"
              sizes="(min-width: 768px) 33vw, 100vw"
            />
            <span className="gold-text mt-6 block font-display text-5xl">{step.number}</span>
            <h3 className="mt-1 text-3xl">{step.title}</h3>
            <p className="mt-2 text-muted">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </Container>
  );
}

export function HowItWorks() {
  const desktop = useIsDesktop();
  const reduced = useReducedMotion();
  const pinned = desktop && !reduced;

  return (
    <section aria-labelledby="how-heading" className="grain relative overflow-x-clip bg-ink">
      <div aria-hidden="true" className="glow-gold pointer-events-none absolute left-0 top-1/3 h-[34rem] w-[34rem] max-w-full opacity-60" />
      <div className="relative z-[2]">{pinned ? <PinnedSteps /> : <StackedSteps />}</div>
    </section>
  );
}
