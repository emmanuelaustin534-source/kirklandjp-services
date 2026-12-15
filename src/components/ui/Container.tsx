import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** "wide" for full-bleed feeling sections, "narrow" for reading text. */
  size?: "narrow" | "default" | "wide";
}

const widths = {
  narrow: "max-w-3xl",
  default: "max-w-7xl",
  wide: "max-w-[96rem]",
};

export function Container({ children, className, as: Tag = "div", size = "default" }: ContainerProps) {
  return <Tag className={cn("mx-auto w-full px-4 sm:px-6 lg:px-10", widths[size], className)}>{children}</Tag>;
}
