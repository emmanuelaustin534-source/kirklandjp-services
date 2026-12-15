"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Field, Honeypot, inputClass } from "@/components/forms/Fields";
import { SubmitButton } from "@/components/forms/SubmitButton";
import { useToast } from "@/components/providers/ToastProvider";
import { site } from "@/data/site";
import { contactSchema, submitToFormspree, type ContactValues } from "@/lib/forms";

type Status = "idle" | "success" | "error";

export function ContactForm() {
  const { toast } = useToast();
  const [status, setStatus] = useState<Status>("idle");
  const [errorText, setErrorText] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema), mode: "onTouched" });

  async function onSubmit(values: ContactValues) {
    setStatus("idle");
    const result = await submitToFormspree(values, "Contact form");
    if (result.ok) {
      setStatus("success");
      toast({ kind: "success", title: "Message sent", description: "Thank you. We will reply shortly." });
      reset();
      return;
    }
    const message =
      result.reason === "not-configured"
        ? `The form is not connected yet. Please call ${site.phone.display} or email ${site.email}.`
        : `Something went wrong. Please try again, call ${site.phone.display} or email ${site.email}.`;
    setErrorText(message);
    setStatus("error");
    toast({ kind: "error", title: "Message not sent", description: message });
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-gold-500/30 bg-charcoal p-8 text-center sm:p-12">
        <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-ok/15 text-ok">
          <Check className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="text-3xl">Thank you</h3>
        <p className="mx-auto mt-3 max-w-md text-muted">Your message is on its way. We will get back to you shortly.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="link-underline mt-6 text-sm font-medium text-gold-300"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative space-y-6" aria-label="Contact form">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="contact-name" label="Name" error={errors.name?.message}>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={inputClass}
            {...register("name")}
          />
        </Field>
        <Field id="contact-email" label="Email" error={errors.email?.message}>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={inputClass}
            {...register("email")}
          />
        </Field>
        <Field id="contact-phone" label="Phone Number" error={errors.phone?.message}>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            className={inputClass}
            {...register("phone")}
          />
        </Field>
        <Field id="contact-subject" label="Subject" error={errors.subject?.message}>
          <input
            id="contact-subject"
            type="text"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            className={inputClass}
            {...register("subject")}
          />
        </Field>
      </div>
      <Field id="contact-message" label="Message" error={errors.message?.message}>
        <textarea
          id="contact-message"
          rows={6}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={inputClass}
          {...register("message")}
        />
      </Field>

      <Honeypot registration={register("company_website")} />

      {status === "error" && (
        <p role="alert" className="rounded-xl border border-bad/40 bg-bad/10 px-4 py-3 text-sm text-bad">
          {errorText}
        </p>
      )}

      <SubmitButton loading={isSubmitting} label="Send message" />
    </form>
  );
}
