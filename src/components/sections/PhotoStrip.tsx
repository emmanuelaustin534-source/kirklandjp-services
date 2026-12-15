import { MediaSlot } from "@/components/media/MediaSlot";
import { Container } from "@/components/ui/Container";
import { MaskReveal } from "@/components/ui/MaskReveal";
import type { MediaId } from "@/data/media";

/** Three large photos in a row with a mask reveal. */
export function PhotoStrip({ ids }: { ids: MediaId[] }) {
  return (
    <section aria-label="Photo gallery" className="bg-ink pb-20 sm:pb-28">
      <Container>
        <div className="grid gap-4 sm:grid-cols-3">
          {ids.map((id, index) => (
            <MaskReveal key={id} delay={index * 0.12} className="aspect-[4/5] rounded-2xl border border-line">
              <MediaSlot id={id} className="h-full w-full" overlay="soft" sizes="(min-width: 640px) 33vw, 100vw" />
            </MaskReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
