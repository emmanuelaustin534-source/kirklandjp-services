"use client";

import { ArrowUpRight, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";

/** Pages where the sticky Call and Book Now bar is hidden. */
const HIDDEN_ON = ["/"];

/** Sticky Call and Book Now bar. Phones only (hidden from 768px up). */
export function StickyMobileBar() {
  const pathname = usePathname();

  if (HIDDEN_ON.includes(pathname)) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[90] border-t border-line bg-ink/92 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <a
          href={site.phone.href}
          aria-label={`Call ${site.phone.display}`}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-gold-500/50 text-sm font-medium text-ivory transition hover:bg-gold-500/10"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call
        </a>
        <a
          href={site.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold inline-flex h-12 items-center justify-center gap-2 rounded-full text-sm font-semibold text-ink"
        >
          Book Now
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
