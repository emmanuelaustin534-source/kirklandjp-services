"use client";

import { ArrowUpRight, ChevronDown, Pause, Play } from "lucide-react";
import { useState } from "react";
import { HeroSlideshow } from "@/components/home/HeroSlideshow";
import { MediaSlot } from "@/components/media/MediaSlot";
import { BookButton, CallButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import { fleet } from "@/data/fleet";
import { site } from "@/data/site";
import { useIsMobileViewport, useReducedMotion } from "@/lib/env-hooks";
import { getLenis } from "@/lib/lenis-store";
import { inputClass } from "@/components/forms/Fields";
import { cn } from "@/lib/utils";

const stripInput = cn(inputClass, "h-12 py-0 text-sm");

/** Full-screen hero: looping video, split-text headline, Book Now and Call buttons, quote strip. */
export function HeroSection() {
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const isMobile = useIsMobileViewport();

  function scrollDown() {
    const target = document.getElementById("trust");
    if (!target) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target, { offset: -70 });
    else target.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      aria-label="Welcome"
      className="grain relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink"
    >
      {isMobile ? (
        <MediaSlot
          id="hero"
          overlay="hero"
          priority
          paused={paused}
          className="absolute inset-0"
          sizes="100vw"
        />
      ) : (
        <HeroSlideshow paused={paused} />
      )}
      <div className="glow-gold pointer-events-none absolute -bottom-40 left-1/2 z-[2] h-[34rem] w-[70rem] max-w-full -translate-x-1/2 opacity-70" />

      <div className="relative z-[3] mx-auto w-full max-w-7xl px-4 pb-8 pt-[calc(var(--nav-h)+3rem)] sm:px-6 lg:px-10 lg:pb-12">
        <Reveal>
          <p className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-gold-300">
            <span aria-hidden="true" className="hairline inline-block h-px w-10" />
            {site.name}
          </p>
        </Reveal>

        <SplitText
          as="h1"
          immediate
          delay={0.2}
          text={site.tagline}
          highlight={["Southern", "California"]}
          className="max-w-4xl text-[2.75rem] leading-[1.02] sm:text-7xl lg:text-8xl"
        />

        <Reveal delay={0.7}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            {site.heroText}
          </p>
        </Reveal>

        <Reveal delay={0.85} className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
          <BookButton size="lg" magnetic />
          <CallButton size="lg" magnetic />
        </Reveal>

        <Reveal delay={1} className="mt-10">
          <form
            aria-label="Quick quote"
            className="grid gap-3 rounded-2xl border border-white/10 bg-ink/55 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl sm:grid-cols-2 sm:p-4 lg:grid-cols-[1.3fr_1.3fr_1fr_1fr_auto]"
            onSubmit={(event) => {
              event.preventDefault();
              window.open(site.bookingUrl, "_blank", "noopener,noreferrer");
            }}
          >
            <label className="sr-only" htmlFor="hero-pickup">
              Pickup
            </label>
            <input
              id="hero-pickup"
              name="pickup"
              type="text"
              placeholder="Pickup"
              autoComplete="off"
              className={stripInput}
            />
            <label className="sr-only" htmlFor="hero-dropoff">
              Drop-off
            </label>
            <input
              id="hero-dropoff"
              name="dropoff"
              type="text"
              placeholder="Drop-off"
              autoComplete="off"
              className={stripInput}
            />
            <label className="sr-only" htmlFor="hero-date">
              Date
            </label>
            <input
              id="hero-date"
              name="date"
              type="date"
              className={cn(stripInput, "text-ivory/90")}
            />
            <label className="sr-only" htmlFor="hero-vehicle">
              Vehicle
            </label>
            <select id="hero-vehicle" name="vehicle" defaultValue="" className={stripInput}>
              <option value="">Vehicle</option>
              {fleet.map((vehicle) => (
                <option key={vehicle.slug} value={vehicle.slug}>
                  {vehicle.name}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="btn-gold inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold text-ink sm:col-span-2 lg:col-span-1"
            >
              Book Now
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </button>
          </form>
        </Reveal>

        <div className="mt-8 flex items-center justify-between">
          <button
            type="button"
            onClick={scrollDown}
            aria-label="Scroll down"
            className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-ivory/70 transition hover:text-gold-300"
          >
            <span className="flex h-10 w-6 items-start justify-center rounded-full border border-ivory/30 pt-2">
              <ChevronDown
                className={cn("h-3 w-3 text-gold-300", !reduced && "animate-float")}
                aria-hidden="true"
              />
            </span>
            Scroll
          </button>

          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-pressed={paused}
            aria-label={paused ? "Play background video" : "Pause background video"}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 bg-ink/50 px-4 text-xs uppercase tracking-[0.2em] text-ivory backdrop-blur transition hover:border-gold-500 hover:text-gold-300"
          >
            {paused ? (
              <Play className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Pause className="h-4 w-4" aria-hidden="true" />
            )}
            {paused ? "Play" : "Pause"}
          </button>
        </div>
      </div>
    </section>
  );
}
