"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Logo } from "@/components/layout/Logo";
import { BookButton, CallButton } from "@/components/ui/Button";
import { FacebookIcon, InstagramIcon } from "@/components/ui/SocialIcons";
import { navItems } from "@/data/nav";
import { site } from "@/data/site";
import { useIsClient } from "@/lib/env-hooks";
import { useFocusTrap } from "@/lib/hooks";
import { lockScroll, unlockScroll } from "@/lib/lenis-store";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

/** Full-screen animated mobile menu. Focus stays inside while it is open. */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const mounted = useIsClient();
  const pathname = usePathname();
  const panel = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const lastPath = useRef(pathname);

  useFocusTrap(panel, open);

  useEffect(() => {
    if (!open) return;
    lockScroll();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [open, onClose]);

  // Close the menu after navigating to another page.
  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          tabIndex={-1}
          data-lenis-prevent
          className="grain fixed inset-0 z-[150] flex flex-col overflow-y-auto bg-ink outline-none"
          initial={{ opacity: 0, y: "-4%" }}
          animate={{ opacity: 1, y: "0%" }}
          exit={{ opacity: 0, y: "-2%" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="glow-gold pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[30rem] -translate-x-1/2" />

          <div className="relative z-[2] flex items-center justify-between px-4 py-4 sm:px-6">
            <Logo />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ivory transition hover:border-gold-500 hover:text-gold-300"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="relative z-[2] flex-1 px-4 pb-6 pt-4 sm:px-6">
            <ul className="space-y-1">
              {navItems.map((item, index) => {
                const hasChildren = Boolean(item.children?.length);
                const isOpen = expanded === item.label;
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + index * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-line"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          "block flex-1 py-4 font-display text-3xl",
                          active ? "text-gold-300" : "text-ivory",
                        )}
                      >
                        {item.label}
                      </Link>
                      {hasChildren && (
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-label={`${isOpen ? "Hide" : "Show"} ${item.label} links`}
                          onClick={() => setExpanded(isOpen ? null : item.label)}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-gold-500"
                        >
                          <ChevronDown
                            className={cn("h-5 w-5 transition-transform duration-300", isOpen && "rotate-180")}
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>
                    {hasChildren && isOpen && (
                      <ul className="mb-4 space-y-1 border-l border-gold-500/30 pl-4">
                        {item.children?.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={onClose}
                              className="block py-2 text-base text-muted transition hover:text-gold-300"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <div className="relative z-[2] space-y-4 border-t border-line px-4 py-6 sm:px-6">
            <div className="flex flex-wrap gap-3">
              <BookButton size="lg" className="flex-1" />
              <CallButton size="lg" className="flex-1" />
            </div>
            <div className="flex items-center gap-4 text-muted">
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="transition hover:text-gold-300"
              >
                <FacebookIcon className="h-6 w-6" />
              </a>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition hover:text-gold-300"
              >
                <InstagramIcon className="h-6 w-6" />
              </a>
              <a href={`mailto:${site.email}`} className="text-sm transition hover:text-gold-300">
                {site.email}
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
