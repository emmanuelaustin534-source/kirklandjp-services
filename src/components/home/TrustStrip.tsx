import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { trustPoints } from "@/data/highlights";

/** Four short proof lines with softly floating gold icons. No numbers, no invented claims. */
export function TrustStrip() {
  return (
    <section id="trust" aria-label="Why travelers trust us" className="grain relative border-y border-line bg-rich py-10 sm:py-12">
      <Container>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
          {trustPoints.map((point, index) => (
            <Reveal as="li" key={point.title} delay={index * 0.08} className="flex items-center gap-4">
              <span
                className="animate-float flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold-500/40 bg-charcoal text-gold-300"
                style={{ animationDelay: `${index * 0.4}s` }}
              >
                <Icon name={point.icon} className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-medium text-ivory sm:text-base">{point.title}</p>
                <p className="hidden text-xs text-muted sm:block">{point.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
