"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import type { NavItem } from "@/data/nav";
import { cn } from "@/lib/utils";

interface NavDropdownProps {
  item: NavItem;
  active: boolean;
}

/**
 * Desktop dropdown. Opens on hover, on keyboard focus, and closes with Esc or when focus leaves.
 * The label is a real link to the section's main page.
 */
export function NavDropdown({ item, active }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const children = item.children ?? [];
  const twoColumns = children.length > 5;
  const panelId = `menu-${item.label.toLowerCase()}`;

  return (
    <div
      ref={wrapper}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(event) => {
        if (!wrapper.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <Link
        href={item.href}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={panelId}
        className={cn(
          "link-underline inline-flex items-center gap-1 py-2 text-sm tracking-wide transition-colors",
          active ? "text-gold-300" : "text-ivory/90 hover:text-gold-300",
        )}
      >
        {item.label}
        <ChevronDown
          className={cn("h-3.5 w-3.5 transition-transform duration-300", open && "rotate-180")}
          aria-hidden="true"
        />
      </Link>

      <div
        id={panelId}
        className={cn(
          "absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 transition duration-300",
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0",
        )}
      >
        <div
          className={cn(
            "grain relative rounded-2xl border border-line bg-charcoal/95 p-3 shadow-2xl shadow-black/70 backdrop-blur-xl",
            twoColumns ? "w-[34rem]" : "w-80",
          )}
        >
          <ul className={cn("grid gap-1", twoColumns && "grid-cols-2")}>
            {children.map((child) => (
              <li key={child.href}>
                <Link
                  href={child.href}
                  tabIndex={open ? 0 : -1}
                  className="block rounded-xl px-4 py-3 transition hover:bg-raised focus-visible:bg-raised"
                >
                  <span className="block text-sm font-medium text-ivory">{child.label}</span>
                  {child.description && (
                    <span className="mt-0.5 block text-xs leading-snug text-muted">{child.description}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hairline my-2" aria-hidden="true" />
          <Link
            href={item.href}
            tabIndex={open ? 0 : -1}
            className="block rounded-xl px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-gold-500 transition hover:text-gold-300"
          >
            View all {item.label.toLowerCase()}
          </Link>
        </div>
      </div>
    </div>
  );
}
