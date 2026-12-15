import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { HoverVideo } from "@/components/media/HoverVideo";
import { MediaSlot } from "@/components/media/MediaSlot";
import type { Airport } from "@/data/airports";
import { cn } from "@/lib/utils";

interface AirportCardProps {
  airport: Airport;
  className?: string;
  /** Show the big code (LAX) above the name. */
  priority?: boolean;
}

/**
 * Photo card for one airport. Large photo, dark gradient, name and code in ivory, small gold arrow.
 * On desktop the photo zooms slowly on hover and the ambient airport clip plays if the file exists.
 */
export function AirportCard({ airport, className, priority = false }: AirportCardProps) {
  return (
    <Link
      href={`/airports/${airport.slug}`}
      data-hover-card
      data-cursor="View"
      aria-label={`${airport.name} (${airport.code})`}
      className={cn("group relative block overflow-hidden rounded-2xl border border-line", className)}
    >
      <div className="absolute inset-0 transition-transform duration-[2800ms] ease-out group-hover:scale-110">
        <MediaSlot id={airport.photoId} priority={priority} className="h-full w-full" sizes="(min-width: 1024px) 40vw, 100vw" />
      </div>
      <HoverVideo videoId="airport-ambient" />
      <div aria-hidden="true" className="overlay-card pointer-events-none absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
        <div>
          <p className="gold-text font-display text-4xl leading-none sm:text-5xl">{airport.code}</p>
          <h3 className="mt-2 font-sans text-sm font-normal text-ivory sm:text-base">{airport.name}</h3>
        </div>
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold-500/60 text-gold-300 transition group-hover:bg-gold-500 group-hover:text-ink"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
