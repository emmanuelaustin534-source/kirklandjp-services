"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";
import type { Faq } from "@/data/faqs";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  items: Faq[];
  className?: string;
}

/** Accessible accordion. Each question is a button that controls its answer. */
export function FaqAccordion({ items, className }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const uid = useId();

  return (
    <div className={cn("divide-y divide-line rounded-2xl border border-line bg-charcoal/60", className)}>
      {items.map((item) => {
        const open = openId === item.id;
        const buttonId = `${uid}-q-${item.id}`;
        const panelId = `${uid}-a-${item.id}`;
        return (
          <div key={item.id}>
            <h3 className="font-sans text-base font-normal">
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : item.id)}
                className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left text-ivory transition-colors hover:text-gold-300 sm:px-7"
              >
                <span className="text-base sm:text-lg">{item.question}</span>
                <Plus
                  className={cn(
                    "h-5 w-5 shrink-0 text-gold-500 transition-transform duration-300",
                    open && "rotate-45",
                  )}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "grid transition-[grid-template-rows] duration-500 ease-out",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-6 text-sm leading-relaxed text-muted sm:px-7 sm:text-base">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
