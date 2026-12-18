import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Container } from "@/components/ui/Container";
import { MaskReveal } from "@/components/ui/MaskReveal";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whoWeAre } from "@/data/about";
import { cn } from "@/lib/utils";

interface WhoWeAreProps {
  /** Show the photo (about-2) beside the text. */
  withImage?: boolean;
  /** Show a "Learn more about us" link. */
  showLink?: boolean;
  tone?: "ink" | "rich";
}

/** "Who we are" story section. Text lives in src/data/about.ts. */
export function WhoWeAre({ withImage = false, showLink = false, tone = "rich" }: WhoWeAreProps) {
  return (
    <Section tone={tone} glow="top" labelledBy="who-heading">
      <Container>
        <div
          className={cn(
            "grid gap-14",
            withImage ? "lg:grid-cols-2 lg:items-center" : "mx-auto max-w-3xl",
          )}
        >
          <div>
            <SectionHeading
              id="who-heading"
              eyebrow={whoWeAre.eyebrow}
              title={whoWeAre.title}
              highlight={whoWeAre.highlight}
            />
            <div className="mt-8 space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              {whoWeAre.paragraphs.map((paragraph, index) => (
                <Reveal key={index} delay={index * 0.08}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
            {showLink && (
              <Reveal delay={0.3} className="mt-8">
                <Link
                  href="/about"
                  className="link-underline inline-flex items-center gap-2 text-sm font-medium text-gold-300"
                >
                  Learn more about us
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Reveal>
            )}
          </div>
          {withImage && (
            <MaskReveal className="aspect-[4/5] rounded-2xl border border-line">
              <MediaSlot
                id="about-2"
                overlay="soft"
                className="h-full w-full"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </MaskReveal>
          )}
        </div>
      </Container>
    </Section>
  );
}
