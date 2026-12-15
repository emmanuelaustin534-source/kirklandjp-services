import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo";
import { cn } from "@/lib/utils";

interface BreadcrumbsProps {
  /** Pages after Home. The last one is the current page (no link). */
  items: Crumb[];
  className?: string;
}

/** Breadcrumb trail with BreadcrumbList structured data. */
export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items];

  return (
    <>
      <nav aria-label="Breadcrumb" className={cn("text-xs text-muted sm:text-sm", className)}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {all.map((crumb, index) => {
            const last = index === all.length - 1;
            return (
              <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                {last || !crumb.href ? (
                  <span aria-current={last ? "page" : undefined} className="text-ivory/90">
                    {crumb.label}
                  </span>
                ) : (
                  <Link href={crumb.href} className="transition-colors hover:text-gold-300">
                    {crumb.label}
                  </Link>
                )}
                {!last && <ChevronRight className="h-3.5 w-3.5 text-gold-700" aria-hidden="true" />}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbJsonLd(all)} />
    </>
  );
}
