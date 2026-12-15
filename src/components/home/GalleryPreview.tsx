import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { galleryItems, galleryPreviewIds } from "@/data/gallery";

/** Masonry preview: 6 photos and 2 short video reels. */
export function GalleryPreview() {
  const items = galleryPreviewIds
    .map((id) => galleryItems.find((item) => item.id === id))
    .filter((item): item is (typeof galleryItems)[number] => Boolean(item));

  return (
    <Section tone="ink" labelledBy="gallery-heading">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            id="gallery-heading"
            eyebrow="Gallery"
            title="A closer look"
            highlight="look"
            text="Dusk arrivals, open doors and the quiet details of the ride."
          />
          <Reveal>
            <Link href="/gallery" className="link-underline inline-flex items-center gap-2 text-sm font-medium text-gold-300">
              View the full gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12">
          <GalleryGrid items={items} playTiles />
        </div>
      </Container>
    </Section>
  );
}
