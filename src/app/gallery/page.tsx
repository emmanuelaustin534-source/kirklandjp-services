import type { Metadata } from "next";
import { GalleryFilter } from "@/components/gallery/GalleryFilter";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedRow } from "@/components/sections/RelatedRow";
import { BookButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { aboutItem, airportItems, vehicleItems } from "@/lib/related";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Gallery",
  description:
    "Photos and short films of the Kirkland JP Limo Services fleet, airport arrivals and special occasions.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Gallery" }]}
        eyebrow="Gallery"
        title="The road, up close"
        highlight={["close"]}
        text="Dusk arrivals, open doors and the quiet details of the ride."
        mediaId="reel-3"
        actions={<BookButton size="lg" />}
      />
      <Section tone="ink" labelledBy="gallery-grid">
        <Container>
          <h2 id="gallery-grid" className="sr-only">
            Gallery
          </h2>
          <GalleryFilter />
        </Container>
      </Section>
      <RelatedRow
        items={[...vehicleItems(["premium-sedan"]), ...airportItems(["lax"]), aboutItem]}
      />
      <CtaBand />
    </>
  );
}
