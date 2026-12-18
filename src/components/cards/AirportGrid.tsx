import { AirportCard } from "@/components/cards/AirportCard";
import { Reveal } from "@/components/ui/Reveal";
import { airports } from "@/data/airports";

/**
 * Bento photo grid of all 7 airports. No maps, no pins.
 * Large screens: 3 cards in the first row (different widths), 4 in the second.
 * Tablets: LAX full width, then pairs. Phones: one column.
 */
const layout: { slug: string; className: string }[] = [
  { slug: "lax", className: "sm:col-span-2 lg:col-span-5 h-[22rem] lg:h-[26rem]" },
  { slug: "vny", className: "lg:col-span-4 h-[18rem] lg:h-[26rem]" },
  { slug: "sna", className: "lg:col-span-3 h-[18rem] lg:h-[26rem]" },
  { slug: "lgb", className: "lg:col-span-4 h-[18rem] lg:h-[22rem]" },
  { slug: "bur", className: "lg:col-span-4 h-[18rem] lg:h-[22rem]" },
  { slug: "san", className: "lg:col-span-4 h-[18rem] lg:h-[22rem]" },
  { slug: "psp", className: "lg:col-span-6 h-[18rem] lg:h-[22rem]" },
  { slug: "ont", className: "sm:col-span-2 lg:col-span-6 h-[18rem] lg:h-[22rem]" },
];

export function AirportGrid() {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
      {layout.map(({ slug, className }, index) => {
        const airport = airports.find((a) => a.slug === slug);
        if (!airport) return null;
        return (
          <Reveal as="li" key={slug} delay={(index % 4) * 0.07} className={className}>
            <AirportCard airport={airport} priority={false} className="h-full w-full" />
          </Reveal>
        );
      })}
    </ul>
  );
}
