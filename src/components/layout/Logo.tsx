import Image from "next/image";
import Link from "next/link";
import { media } from "@/data/media";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** "wordmark" is the name only (top menu). "full" has the car emblem and tagline (footer). */
  variant?: "wordmark" | "full";
  priority?: boolean;
}

/** The logo. The files are public/images/logo.png (wordmark) and public/images/logo-full.png (full). */
export function Logo({ className, variant = "wordmark", priority = false }: LogoProps) {
  const full = variant === "full";
  const slot = full ? media["logo-full"] : media.logo;
  return (
    <Link
      href="/"
      aria-label={`${site.name} home`}
      className={cn("inline-flex items-center", className)}
    >
      <Image
        src={slot.src}
        alt={slot.alt}
        width={full ? 900 : 1000}
        height={full ? 577 : 162}
        priority={priority}
        className={full ? "h-32 w-auto sm:h-36" : "h-9 w-auto sm:h-10"}
      />
    </Link>
  );
}
