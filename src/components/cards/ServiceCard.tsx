import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { HoverVideo } from "@/components/media/HoverVideo";
import { MediaSlot } from "@/components/media/MediaSlot";
import { TiltCard } from "@/components/ui/TiltCard";
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  service: Service;
  className?: string;
}

/** Large photo card. On desktop a short video preview plays on hover. Touch screens show the photo only. */
export function ServiceCard({ service, className }: ServiceCardProps) {
  return (
    <TiltCard className={className}>
      <Link
        href={`/services/${service.slug}`}
        data-hover-card
        data-cursor="View"
        className={cn(
          "group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-line sm:aspect-[4/5] lg:aspect-[3/4]",
        )}
      >
        <div className="absolute inset-0 transition-transform duration-[2200ms] ease-out group-hover:scale-[1.06]">
          <MediaSlot id={service.photoId} className="h-full w-full" sizes="(min-width: 1024px) 33vw, 100vw" />
        </div>
        <HoverVideo videoId={service.videoId} />
        <div aria-hidden="true" className="overlay-card pointer-events-none absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
          {service.suggested && <span className="sr-only">Additional service. </span>}
          <h3 className="text-3xl text-ivory sm:text-4xl">{service.title}</h3>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-ivory/75">{service.summary}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-gold-300">
            Explore
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold-500/60 transition group-hover:bg-gold-500 group-hover:text-ink">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </span>
        </div>
      </Link>
    </TiltCard>
  );
}
