import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  /** One word or phrase in the title that gets the gold gradient. */
  highlight?: string;
  text?: string;
  align?: "left" | "center";
  id?: string;
  as?: "h1" | "h2";
  className?: string;
}

/** Eyebrow + title (one gold word) + optional text. */
export function SectionHeading({
  eyebrow,
  title,
  highlight,
  text,
  align = "left",
  id,
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  const parts = highlight && title.includes(highlight) ? title.split(highlight) : [title];

  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Reveal>
          <p
            className={cn(
              "mb-4 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.28em] text-gold-500",
              align === "center" && "justify-center",
            )}
          >
            <span aria-hidden="true" className="hairline inline-block h-px w-10" />
            {eyebrow}
          </p>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <Tag id={id} className="text-4xl sm:text-5xl lg:text-6xl">
          {parts.length === 2 ? (
            <>
              {parts[0]}
              <span className="gold-text gold-sheen">{highlight}</span>
              {parts[1]}
            </>
          ) : (
            title
          )}
        </Tag>
      </Reveal>
      {text && (
        <Reveal delay={0.12}>
          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">{text}</p>
        </Reveal>
      )}
    </div>
  );
}
