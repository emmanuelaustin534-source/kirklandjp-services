import { cn } from "@/lib/utils";

interface MediaPlaceholderProps {
  label: string;
  className?: string;
  /** Hide the small gold label (for tiny thumbnails). */
  hideLabel?: boolean;
}

/**
 * Stylish stand-in for a missing photo or video:
 * a slow-moving black and gold gradient with film grain and a small gold label.
 */
export function MediaPlaceholder({ label, className, hideLabel = false }: MediaPlaceholderProps) {
  return (
    <div className={cn("grain absolute inset-0 overflow-hidden", className)} role="img" aria-label={label}>
      <div className="placeholder-flow" />
      {!hideLabel && (
        <span className="absolute left-3 top-3 z-[2] max-w-[85%] truncate rounded-full border border-gold-500/30 bg-ink/60 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.14em] text-gold-300 backdrop-blur-sm">
          {label}
        </span>
      )}
    </div>
  );
}
