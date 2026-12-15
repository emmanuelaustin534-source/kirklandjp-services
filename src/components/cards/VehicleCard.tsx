import { ArrowUpRight, Luggage, Users } from "lucide-react";
import Link from "next/link";
import { HoverVideo } from "@/components/media/HoverVideo";
import { MediaSlot } from "@/components/media/MediaSlot";
import type { Vehicle } from "@/data/fleet";
import { cn } from "@/lib/utils";

interface VehicleCardProps {
  vehicle: Vehicle;
  className?: string;
  /** Size of the title. "large" is used in the horizontal showcase. */
  size?: "default" | "large";
}

/** Vehicle panel: photo, passengers, luggage, hover video, link to the vehicle page. */
export function VehicleCard({ vehicle, className, size = "default" }: VehicleCardProps) {
  return (
    <Link
      href={`/fleet/${vehicle.slug}`}
      data-hover-card
      data-cursor="View"
      className={cn("group relative block overflow-hidden rounded-3xl border border-line", className)}
    >
      <div className="absolute inset-0 transition-transform duration-[2200ms] ease-out group-hover:scale-[1.05]">
        <MediaSlot id={vehicle.coverId} className="h-full w-full" sizes="(min-width: 1024px) 70vw, 100vw" />
      </div>
      <HoverVideo videoId={vehicle.videoId} />
      <div aria-hidden="true" className="overlay-card pointer-events-none absolute inset-0" />

      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-6 sm:p-9">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-gold-300">{vehicle.model}</p>
          <h3 className={cn("mt-2 text-ivory", size === "large" ? "text-5xl sm:text-6xl" : "text-4xl")}>
            {vehicle.name}
          </h3>
          <p className="mt-2 max-w-md text-ivory/75">{vehicle.summary}</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <ul className="flex flex-wrap gap-3 text-sm text-ivory">
            <li className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink/50 px-4 py-2 backdrop-blur">
              <Users className="h-4 w-4 text-gold-300" aria-hidden="true" />
              {vehicle.passengers} Passengers
            </li>
            <li className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink/50 px-4 py-2 backdrop-blur">
              <Luggage className="h-4 w-4 text-gold-300" aria-hidden="true" />
              {vehicle.luggage} Luggage
            </li>
          </ul>
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-gold-300">
            View vehicle
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/60 transition group-hover:bg-gold-500 group-hover:text-ink">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
