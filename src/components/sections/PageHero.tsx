import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SplitText } from "@/components/ui/SplitText";
import type { MediaId } from "@/data/media";
import type { Crumb } from "@/lib/seo";

interface PageHeroProps {
  breadcrumbs: Crumb[];
  eyebrow?: string;
  title: string;
  /** Words in the title that get the gold gradient. */
  highlight?: string[];
  text?: string;
  /** Background photo or video slot id. */
  mediaId: MediaId;
  actions?: ReactNode;
  /** Small chips shown under the text (for example passengers and luggage). */
  meta?: ReactNode;
}

/** Inner page hero: video or photo background, dark overlay, breadcrumbs, split-text title. */
export function PageHero({ breadcrumbs, eyebrow, title, highlight, text, mediaId, actions, meta }: PageHeroProps) {
  return (
    <section className="grain relative isolate flex min-h-[68svh] items-end overflow-hidden bg-ink">
      <MediaSlot id={mediaId} overlay="hero" priority className="absolute inset-0" sizes="100vw" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-40 bg-gradient-to-t from-ink to-transparent"
      />
      <Container className="relative z-[3] pb-14 pt-[calc(var(--nav-h)+4rem)] sm:pb-20">
        <Breadcrumbs items={breadcrumbs} className="mb-8" />
        {eyebrow && (
          <Reveal>
            <p className="mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-gold-300">
              <span aria-hidden="true" className="hairline inline-block h-px w-10" />
              {eyebrow}
            </p>
          </Reveal>
        )}
        <SplitText
          as="h1"
          text={title}
          highlight={highlight}
          immediate
          className="max-w-4xl text-5xl sm:text-6xl lg:text-7xl"
        />
        {text && (
          <Reveal delay={0.25}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">{text}</p>
          </Reveal>
        )}
        {meta && (
          <Reveal delay={0.3} className="mt-6">
            {meta}
          </Reveal>
        )}
        {actions && (
          <Reveal delay={0.35} className="mt-8 flex flex-wrap gap-3">
            {actions}
          </Reveal>
        )}
      </Container>
    </section>
  );
}
