import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const inputClass =
  "w-full rounded-xl border border-line bg-charcoal px-4 py-3 text-base text-ivory placeholder:text-muted/70 transition focus:border-gold-500 focus:bg-raised focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-steel/60 aria-[invalid=true]:border-bad";

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
  className?: string;
  optional?: boolean;
}

export function Field({ id, label, error, children, className, optional }: FieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={id} className="block text-sm font-medium text-ivory">
        {label}
        {optional && <span className="ml-2 text-xs font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-bad">
          {error}
        </p>
      )}
    </div>
  );
}

/** Hidden spam trap. People never see or tab to it. Bots tend to fill it in. */
export function Honeypot({ registration }: { registration: React.InputHTMLAttributes<HTMLInputElement> }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" tabIndex={-1} autoComplete="off" {...registration} />
      </label>
    </div>
  );
}
