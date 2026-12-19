"use client";

import { Play } from "lucide-react";
import { useState } from "react";
import { MediaSlot } from "@/components/media/MediaSlot";
import { VideoModal } from "@/components/media/VideoModal";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";

/** Tall, full-width video band with a slow zoom. "Watch our story" opens the brand film in a lightbox. */
// OWNER_TO_CONFIRM: the band headline and line below are developer-written (SUGGESTED).
export function CinematicBand() {
  const [open, setOpen] = useState(false);

  return (
    <section
      aria-labelledby="band-heading"
      className="grain relative isolate flex min-h-[88svh] items-center overflow-hidden bg-ink"
    >
      <Parallax amount={8}>
        <div className="slow-zoom absolute inset-0">
          <MediaSlot
            id="experience-band"
            overlay="hero"
            className="absolute inset-0"
            sizes="100vw"
          />
        </div>
      </Parallax>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] bg-ink/40" />

      <Container className="relative z-[3] py-24 text-center" size="narrow">
        <Reveal>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-gold-300">
            Our story
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 id="band-heading" className="text-5xl sm:text-6xl lg:text-7xl">
            Calm. Elegant. <span className="gold-text gold-sheen">On time.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-xl text-lg text-ivory/80">
            Every ride is planned around you. The details are handled before you arrive.
          </p>
        </Reveal>
        <Reveal delay={0.2} className="mt-10">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            data-cursor="Play"
            className={buttonClasses("outline", "lg", "bg-ink/40 backdrop-blur")}
          >
            <Play className="h-4 w-4" aria-hidden="true" fill="currentColor" />
            Watch our story
          </button>
        </Reveal>
      </Container>

      <VideoModal
        open={open}
        onClose={() => setOpen(false)}
        mediaId="brand-film"
        title="Kirkland JP Limo Services brand film"
      />
    </section>
  );
}
