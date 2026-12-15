import { MediaSlot } from "@/components/media/MediaSlot";
import { BookButton, CallButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/site";

/** "Ready to Ride in Comfort?" closing call to action with a background video. Ends every page. */
export function CtaBand() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="grain relative isolate overflow-hidden bg-ink py-28 sm:py-36"
    >
      <MediaSlot id="cta-band" overlay="hero" className="absolute inset-0" sizes="100vw" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-ink/45"
      />
      <Container className="relative z-[3] text-center" size="narrow">
        <Reveal>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-gold-300">
            {site.name}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 id="cta-heading" className="text-5xl sm:text-6xl lg:text-7xl">
            Ready to Ride in <span className="gold-text gold-sheen">Comfort?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-6 max-w-xl text-lg text-ivory/80">{site.closingCta.text}</p>
        </Reveal>
        <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <BookButton size="lg" magnetic />
          <CallButton size="lg" magnetic />
        </Reveal>
      </Container>
    </section>
  );
}
