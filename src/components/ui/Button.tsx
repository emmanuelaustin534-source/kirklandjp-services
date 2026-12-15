import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Magnetic } from "@/components/ui/Magnetic";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type Variant = "gold" | "outline" | "ghost";
type Size = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide whitespace-nowrap transition duration-300 focus-visible:outline-2";

const variants: Record<Variant, string> = {
  // Text on gold is always black (#050505) for AA contrast.
  gold: "btn-gold text-ink shadow-[0_8px_30px_-10px_rgb(201_165_92/0.55)] hover:shadow-[0_12px_40px_-8px_rgb(232_207_143/0.6)]",
  outline:
    "border border-gold-500/50 text-ivory hover:border-gold-300 hover:bg-gold-500/10 hover:text-gold-100",
  ghost: "text-ivory hover:text-gold-300",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-base",
};

export function buttonClasses(variant: Variant = "gold", size: Size = "md", className?: string): string {
  return cn(base, variants[variant], sizes[size], className);
}

interface LinkButtonProps extends Omit<ComponentProps<typeof Link>, "className"> {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

/** Internal link styled as a button. */
export function LinkButton({ variant = "gold", size = "md", className, children, ...props }: LinkButtonProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}

interface BookButtonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  label?: string;
  magnetic?: boolean;
}

/** Every "Book Now" button on the site opens the booking link in a new tab. */
export function BookButton({
  variant = "gold",
  size = "md",
  className,
  label = "Book Now",
  magnetic = false,
}: BookButtonProps) {
  const button = (
    <a
      href={site.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClasses(variant, size, className)}
    >
      <span>{label}</span>
      <ArrowUpRight
        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
  return magnetic ? <Magnetic>{button}</Magnetic> : button;
}

interface CallButtonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  showNumber?: boolean;
  magnetic?: boolean;
}

export function CallButton({
  variant = "outline",
  size = "md",
  className,
  showNumber = true,
  magnetic = false,
}: CallButtonProps) {
  const button = (
    <a
      href={site.phone.href}
      className={buttonClasses(variant, size, className)}
      aria-label={`Call ${site.phone.display}`}
    >
      <Phone className="h-4 w-4" aria-hidden="true" />
      <span>{showNumber ? site.phone.display : "Call"}</span>
    </a>
  );
  return magnetic ? <Magnetic>{button}</Magnetic> : button;
}
