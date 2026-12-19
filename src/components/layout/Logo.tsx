import Image from "next/image";
import Link from "next/link";
import { media } from "@/data/media";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  /** "wordmark" is the crest with the name beside it (top menu). "full" is the large crest alone (footer). */
  variant?: "wordmark" | "full";
  priority?: boolean;
}

/** The logo. The files are public/images/logo.png (small crest) and public/images/logo-full.png (large crest). */
export function Logo({ className, variant = "wordmark", priority = false }: LogoProps) {
  const full = variant === "full";
  const slot = full ? media["logo-full"] : media.logo;
  return (
    <Link href="/" aria-label={`${site.name} home`} className={cn("inline-flex items-center gap-3", className)}>
      <Image
        src={slot.src}
        alt={full ? slot.alt : ""}
        width={full ? 800 : 384}
        height={full ? 800 : 384}
        priority={priority}
        className={full ? "h-36 w-36 sm:h-40 sm:w-40" : "h-12 w-12 sm:h-14 sm:w-14"}
      />
      {!full && (
        <span className="flex flex-col leading-none">
          <span className="gold-text font-display text-2xl font-semibold tracking-wide sm:text-[1.7rem]">Kirkland JP</span>
          <span className="mt-1.5 text-[0.6rem] font-medium uppercase tracking-[0.34em] text-gold-300 sm:text-[0.65rem]">
            Limo Services
          </span>
        </span>
      )}
    </Link>
  );
}