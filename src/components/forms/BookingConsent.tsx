"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { BookButton, buttonClasses, CallButton } from "@/components/ui/Button";

/** Terms checkbox. The Book Now button stays locked until it is ticked. */
export function BookingConsent() {
  const [agreed, setAgreed] = useState(false);
  const id = useId();

  return (
    <div className="mt-2 flex w-full max-w-xl flex-col items-center gap-6">
      <label
        htmlFor={id}
        className="flex cursor-pointer items-start gap-3 text-left text-sm leading-relaxed text-muted"
      >
        <input
          id={id}
          type="checkbox"
          checked={agreed}
          onChange={(event) => setAgreed(event.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-gold-500"
        />
        <span>
          I have read and agree to the Kirkland JP Services Reservation{" "}
          <Link href="/terms" target="_blank" className="text-gold-300 underline">
            Terms &amp; Conditions
          </Link>
          , including the{" "}
          <Link href="/cancellation-policy" target="_blank" className="text-gold-300 underline">
            Cancellation
          </Link>
          , Wait Time, and Cabin Standards policies.
        </span>
      </label>

      <div className="flex flex-wrap items-center justify-center gap-4">
        {agreed ? (
          <BookButton size="lg" className="px-12 text-lg" />
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            className={buttonClasses("gold", "lg", "cursor-not-allowed px-12 text-lg opacity-40")}
          >
            Book Now
          </button>
        )}
        <CallButton size="lg" />
      </div>
      <p className="min-h-5 text-xs text-muted" role="status">
        {agreed ? "" : "Tick the box above to continue to booking."}
      </p>
    </div>
  );
}
