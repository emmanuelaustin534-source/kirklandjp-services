import { MediaSlot } from "@/components/media/MediaSlot";
import { BookButton, LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grain relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-ink px-4 text-center">
      <MediaSlot id="hero-poster" overlay="hero" className="absolute inset-0" />
      <div className="absolute inset-0 z-[2] bg-ink/60" aria-hidden="true" />
      <div className="relative z-[3] max-w-xl">
        <p className="gold-text font-display text-8xl sm:text-9xl">404</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">This road does not lead anywhere</h1>
        <p className="mt-4 text-ivory/80">The page you are looking for has moved or does not exist.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <LinkButton href="/" size="lg">
            Back to home
          </LinkButton>
          <BookButton variant="outline" size="lg" />
        </div>
      </div>
    </section>
  );
}
