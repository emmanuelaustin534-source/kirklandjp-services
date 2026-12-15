"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Field, Honeypot, inputClass } from "@/components/forms/Fields";
import { SubmitButton } from "@/components/forms/SubmitButton";
import { useToast } from "@/components/providers/ToastProvider";
import { fleet } from "@/data/fleet";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { quoteSchema, submitToFormspree, type QuoteValues } from "@/lib/forms";

type Status = "idle" | "success" | "error";

const passengerOptions = Array.from({ length: 12 }, (_, i) => String(i + 1));

function describe(id: string, error?: string) {
  return {
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
  } as const;
}

export function QuoteForm() {
  const { toast } = useToast();
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema),
    mode: "onTouched",
    defaultValues: { service: "", vehicle: "", passengers: "" },
  });

  async function onSubmit(values: QuoteValues) {
    setStatus("idle");
    const result = await submitToFormspree(values, "Quote request");
    if (result.ok) {
      setStatus("success");
      toast({ kind: "success", title: "Quote request sent", description: "We will reply with the details." });
      reset();
      return;
    }
    const message =
      result.reason === "not-configured"
        ? `The form is not connected yet. Please call ${site.phone.display} or email ${site.email}.`
        : `Something went wrong. Please try again, call ${site.phone.display} or email ${site.email}.`;
    setErrorText(message);
    setStatus("error");
    toast({ kind: "error", title: "Request not sent", description: message });
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-gold-500/30 bg-charcoal p-8 text-center sm:p-12">
        <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-ok/15 text-ok">
          <Check className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="text-3xl">Request received</h3>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Thank you. We will review your trip and reply with a quote.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="link-underline mt-6 text-sm font-medium text-gold-300">
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative space-y-6" aria-label="Request a quote">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="q-name" label="Name" error={errors.name?.message}>
          <input id="q-name" type="text" autoComplete="name" className={inputClass} {...describe("q-name", errors.name?.message)} {...register("name")} />
        </Field>
        <Field id="q-email" label="Email" error={errors.email?.message}>
          <input id="q-email" type="email" autoComplete="email" className={inputClass} {...describe("q-email", errors.email?.message)} {...register("email")} />
        </Field>
        <Field id="q-phone" label="Phone" error={errors.phone?.message}>
          <input id="q-phone" type="tel" autoComplete="tel" className={inputClass} {...describe("q-phone", errors.phone?.message)} {...register("phone")} />
        </Field>
        <Field id="q-service" label="Service" error={errors.service?.message}>
          <select id="q-service" className={inputClass} {...describe("q-service", errors.service?.message)} {...register("service")}>
            <option value="">Choose a service</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </Field>
        <Field id="q-pickup" label="Pickup" error={errors.pickup?.message}>
          <input id="q-pickup" type="text" className={inputClass} {...describe("q-pickup", errors.pickup?.message)} {...register("pickup")} />
        </Field>
        <Field id="q-dropoff" label="Drop-off" error={errors.dropoff?.message}>
          <input id="q-dropoff" type="text" className={inputClass} {...describe("q-dropoff", errors.dropoff?.message)} {...register("dropoff")} />
        </Field>
        <Field id="q-date" label="Date" error={errors.date?.message}>
          <input id="q-date" type="date" className={inputClass} {...describe("q-date", errors.date?.message)} {...register("date")} />
        </Field>
        <Field id="q-time" label="Time" error={errors.time?.message}>
          <input id="q-time" type="time" className={inputClass} {...describe("q-time", errors.time?.message)} {...register("time")} />
        </Field>
        <Field id="q-passengers" label="Passengers" error={errors.passengers?.message}>
          <select id="q-passengers" className={inputClass} {...describe("q-passengers", errors.passengers?.message)} {...register("passengers")}>
            <option value="">Choose</option>
            {passengerOptions.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </Field>
        <Field id="q-vehicle" label="Vehicle" error={errors.vehicle?.message}>
          <select id="q-vehicle" className={inputClass} {...describe("q-vehicle", errors.vehicle?.message)} {...register("vehicle")}>
            <option value="">Choose a vehicle</option>
            {fleet.map((v) => (
              <option key={v.slug} value={v.name}>
                {v.name} ({v.passengers} passengers)
              </option>
            ))}
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </Field>
      </div>
      <Field id="q-notes" label="Notes" optional error={errors.notes?.message}>
        <textarea id="q-notes" rows={4} className={inputClass} {...describe("q-notes", errors.notes?.message)} {...register("notes")} />
      </Field>

      <Honeypot registration={register("company_website")} />

      {status === "error" && (
        <p role="alert" className="rounded-xl border border-bad/40 bg-bad/10 px-4 py-3 text-sm text-bad">
          {errorText}
        </p>
      )}

      <SubmitButton loading={isSubmitting} label="Request a quote" />
    </form>
  );
}
