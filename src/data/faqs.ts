import { site } from "@/data/site";

export type FaqGroup =
  | "booking"
  | "airports"
  | "luggage-passengers"
  | "delays"
  | "changes-cancellations"
  | "payment"
  | "child-seats"
  | "corporate"
  | "service-area"
  | "contact";

export interface Faq {
  id: string;
  group: FaqGroup;
  question: string;
  answer: string;
  /** true = written by the developer, not from the client's site. OWNER_TO_CONFIRM */
  suggested: boolean;
}

export const faqGroupLabels: Record<FaqGroup, string> = {
  booking: "Booking",
  airports: "Airports",
  "luggage-passengers": "Luggage and passengers",
  delays: "Delays",
  "changes-cancellations": "Changes and cancellations",
  payment: "Payment",
  "child-seats": "Child seats",
  corporate: "Corporate accounts",
  "service-area": "Service area",
  contact: "Contact",
};

export const faqs: Faq[] = [
  {
    id: "how-to-book",
    group: "booking",
    question: "How do I book a ride?",
    answer:
      "Choose Book Now, then select your pickup, drop-off, date and vehicle. You will receive instant confirmation. If your trip needs something special, send a quote request and we will reply with details.", // OWNER_TO_CONFIRM
    suggested: true,
  },
  {
    id: "pricing",
    group: "booking",
    question: "How much does a ride cost?",
    answer:
      "Rates depend on the route, date, time and vehicle. We do not publish fixed prices online. Request a quote and we will respond with a clear price.", // OWNER_TO_CONFIRM
    suggested: true,
  },
  {
    id: "which-airports",
    group: "airports",
    question: "Which airports do you serve?",
    answer:
      "We provide reliable airport transportation to major California airports: Los Angeles International (LAX), Van Nuys (VNY), John Wayne (SNA), Long Beach (LGB), Hollywood Burbank (BUR), San Diego International (SAN) and Palm Springs International (PSP).",
    suggested: false,
  },
  {
    id: "flight-number",
    group: "airports",
    question: "Should I share my flight details?",
    answer:
      "Yes. Flight details help your chauffeur plan the pickup. Add them when you book, or send them to us before your trip.", // OWNER_TO_CONFIRM
    suggested: true,
  },
  {
    id: "passengers-luggage",
    group: "luggage-passengers",
    question: "How many passengers and bags fit in each vehicle?",
    answer:
      "The Premium Sedan (Mercedes E-Class) seats 3 passengers with 3 pieces of luggage. The Luxury SUV seats 6 with 6 pieces of luggage. The Executive Sprinter (Mercedes Sprinter) seats 12 with 12 pieces of luggage.",
    suggested: false,
  },
  {
    id: "larger-groups",
    group: "luggage-passengers",
    question: "Which vehicle suits a larger group?",
    answer:
      "The Executive Sprinter is perfect for larger groups and events, with room for up to 12 passengers and 12 pieces of luggage.",
    suggested: false,
  },
  {
    id: "flight-delays",
    group: "delays",
    question: "What happens if my flight is delayed?",
    answer:
      "Tell us your flight details when you book and contact us as soon as you learn about a delay. We will work with you to adjust your pickup. Waiting-time terms are confirmed at booking.", // OWNER_TO_CONFIRM
    suggested: true,
  },
  {
    id: "changes",
    group: "changes-cancellations",
    question: "Can I change or cancel my booking?",
    answer:
      "Contact us as early as you can if your plans change. Change and cancellation terms are confirmed when you book.", // OWNER_TO_CONFIRM
    suggested: true,
  },
  {
    id: "payment-methods",
    group: "payment",
    question: "How do I pay?",
    answer:
      "Payment options are shown during booking. If you request a quote, we will explain how payment works when we reply.", // OWNER_TO_CONFIRM
    suggested: true,
  },
  {
    id: "child-seats",
    group: "child-seats",
    question: "Do you provide child seats?",
    answer:
      "Child seats are available on request. Please mention them when you book so we can arrange one for your trip.", // OWNER_TO_CONFIRM
    suggested: true,
  },
  {
    id: "corporate-accounts",
    group: "corporate",
    question: "Do you work with business clients?",
    answer:
      "Yes. We provide professional transportation for executives and business clients. Contact us to discuss regular business travel.",
    suggested: false,
  },
  {
    id: "service-area",
    group: "service-area",
    question: "Where do you operate?",
    answer: site.serviceArea,
    suggested: false,
  },
  {
    id: "contact-us",
    group: "contact",
    question: "How can I contact you?",
    answer: `Call ${site.phone.display} or email ${site.email}. You can also use the contact form on this website.`,
    suggested: false,
  },
  // Extra answers used on service pages ---------------------------------------
  {
    id: "hourly-service",
    group: "booking",
    question: "Do you offer hourly service?",
    answer:
      "Yes. Private Chauffeur is a luxury hourly and point-to-point service for any occasion.",
    suggested: false,
  },
  {
    id: "event-transport",
    group: "booking",
    question: "Can you provide transportation for events?",
    answer:
      "Yes. Private Chauffeur suits weddings, proms, nights out, concerts, sports games and wine country trips. Tell us your plans and we will suggest the right vehicle.", // OWNER_TO_CONFIRM
    suggested: true,
  },
];

/** The 10 core questions shown on /faq, one for each group. */
export const coreFaqIds = [
  "how-to-book",
  "which-airports",
  "passengers-luggage",
  "flight-delays",
  "changes",
  "payment-methods",
  "child-seats",
  "corporate-accounts",
  "service-area",
  "contact-us",
] as const;

export const homeFaqIds = ["how-to-book", "which-airports", "passengers-luggage", "pricing"] as const;

export function getFaqs(ids: readonly string[]): Faq[] {
  return ids
    .map((id) => faqs.find((f) => f.id === id))
    .filter((f): f is Faq => Boolean(f));
}
