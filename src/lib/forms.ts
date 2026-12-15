import { z } from "zod";
import { site } from "@/data/site";

const phoneRegex = /^[0-9+()\-.\s]{7,20}$/;

/** The honeypot field. Real visitors never see it. Bots fill it in, and we drop those messages. */
const honeypot = z.string().max(0).optional();

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.email("Please enter a valid email address."),
  phone: z.string().trim().regex(phoneRegex, "Please enter a valid phone number."),
  subject: z.string().trim().min(3, "Please add a short subject."),
  message: z.string().trim().min(10, "Please write a few words about how we can help."),
  company_website: honeypot,
});
export type ContactValues = z.infer<typeof contactSchema>;

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.email("Please enter a valid email address."),
  phone: z.string().trim().regex(phoneRegex, "Please enter a valid phone number."),
  service: z.string().min(1, "Please choose a service."),
  pickup: z.string().trim().min(3, "Please enter a pickup location."),
  dropoff: z.string().trim().min(3, "Please enter a drop-off location."),
  date: z.string().min(1, "Please choose a date."),
  time: z.string().min(1, "Please choose a time."),
  passengers: z.string().min(1, "Please choose the number of passengers."),
  vehicle: z.string().min(1, "Please choose a vehicle."),
  notes: z.string().trim().max(1500, "Please keep notes under 1500 characters.").optional(),
  company_website: honeypot,
});
export type QuoteValues = z.infer<typeof quoteSchema>;

export type SubmitResult = { ok: true } | { ok: false; reason: "not-configured" | "failed" };

/**
 * Sends form values to Formspree. There is no backend and no database.
 * Returns ok:true for honeypot hits too, so bots get no signal that they were caught.
 */
export async function submitToFormspree(values: Record<string, unknown>, formName: string): Promise<SubmitResult> {
  if (typeof values.company_website === "string" && values.company_website.length > 0) {
    return { ok: true };
  }
  if (!site.formspreeId) {
    return { ok: false, reason: "not-configured" };
  }

  const { company_website: _ignored, ...fields } = values;
  void _ignored;

  try {
    const response = await fetch(`https://formspree.io/f/${site.formspreeId}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ form: formName, ...fields }),
    });
    return response.ok ? { ok: true } : { ok: false, reason: "failed" };
  } catch {
    return { ok: false, reason: "failed" };
  }
}
