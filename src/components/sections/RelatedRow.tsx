import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { MediaSlot } from "@/components/media/MediaSlot";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { MediaId } from "@/data/media";

export interface RelatedItem {
  href: string;
  title: string;
  description?: string;
  /** A photo slot id (not a video). */
  mediaId: MediaId;
}

interface RelatedRowProps {
  items: RelatedItem[];
  title?: string;
  eyebrow?: string;
}

/** "Related" row that ends every page and keeps the whole site linked together. */
export function RelatedRow({ items, title = "Related", eyebrow = "Keep exploring" }: RelatedRowProps) {
  if (items.length === 0) return null;
  return (
    <Section tone="rich" className="!py-16 sm:!py-20" labelledBy="related-heading">
      <Container>
        <SectionHeading
          id="related-heading"
          eyebrow={eyebrow}
          title={title}
          highlight={title.split(" ").slice(-1)[0]}
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <Reveal as="li" key={item.href} delay={index * 0.06}>
              <Link
                href={item.href}
                data-cursor="View"
                className="group relative block aspect-[4/3] overflow-hidden rounded-2xl border border-line"
              >
                <div className="absolute inset-0 transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]">
                  <MediaSlot id={item.mediaId} className="h-full w-full" overlay="card" sizes="(min-width: 1024px) 33vw, 100vw" />
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <h3 className="text-2xl text-ivory">{item.title}</h3>
                    {item.description && <p className="mt-1 text-sm text-ivory/70">{item.description}</p>}
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-500/60 text-gold-300 transition group-hover:bg-gold-500 group-hover:text-ink">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
