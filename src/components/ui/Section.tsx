import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  /** "ink" is the page black, "rich" is the alternate section black. */
  tone?: "ink" | "rich";
  /** Soft radial gold glow in the background. */
  glow?: "top" | "bottom" | "center" | "none";
  /** Fine film grain. */
  grain?: boolean;
  labelledBy?: string;
}

export function Section({
  children,
  className,
  id,
  tone = "ink",
  glow = "none",
  grain = true,
  labelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative py-20 sm:py-24 lg:py-32",
        tone === "ink" ? "bg-ink" : "bg-rich",
        grain && "grain",
        className,
      )}
    >
      {glow !== "none" && (
        <div
          aria-hidden="true"
          className={cn(
            "glow-gold pointer-events-none absolute left-1/2 h-[36rem] w-[60rem] max-w-full -translate-x-1/2",
            glow === "top" && "-top-48",
            glow === "bottom" && "-bottom-48",
            glow === "center" && "top-1/2 -translate-y-1/2",
          )}
        />
      )}
      <div className="relative z-[2]">{children}</div>
    </section>
  );
}
