"use client";

import { buttonClasses, LinkButton } from "@/components/ui/Button";
import { site } from "@/data/site";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="grain relative flex min-h-[100svh] items-center justify-center bg-ink px-4 text-center">
      <div className="max-w-xl">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-500">Something went wrong</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">A small detour</h1>
        <p className="mt-4 text-muted">
          Please try again. If it keeps happening, call {site.phone.display} and we will help right away.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button type="button" onClick={reset} className={buttonClasses("gold", "lg")}>
            Try again
          </button>
          <LinkButton href="/" variant="outline" size="lg">
            Back to home
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
