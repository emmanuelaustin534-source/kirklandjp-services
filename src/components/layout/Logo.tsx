import Image from "next/image";
import Link from "next/link";
import { media } from "@/data/media";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** "gold" for dark backgrounds (default), "light" for the ivory version. */
  variant?: "gold" | "light";
  priority?: boolean;
}

/** The logo slot. Replace public/images/logo.svg with the client's logo (same file name). */
export function Logo({ className, variant = "gold", priority = false }: LogoProps) {
  const slot = variant === "gold" ? media.logo : media["logo-light"];
  return (
    <Link href="/" aria-label={`${site.name} home`} className={cn("inline-flex items-center", className)}>
      <Image
        src={slot.src}
        alt={slot.alt}
        width={320}
        height={64}
        priority={priority}
        className="h-9 w-auto sm:h-10"
      />
    </Link>
  );
}
