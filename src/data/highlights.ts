/**
 * Trust strip and "Why choose us" points.
 * Trust strip + first three "why" points come from the client's own claims.
 * Items with suggested: true are developer-written. OWNER_TO_CONFIRM.
 */

export type IconName =
  | "badge-check"
  | "user-round-check"
  | "sparkles"
  | "zap"
  | "clock"
  | "plane"
  | "handshake"
  | "glass-water"
  | "baby";

export interface Highlight {
  icon: IconName;
  title: string;
  text: string;
  suggested: boolean;
}

export const trustPoints: Highlight[] = [
  { icon: "badge-check", title: "Licensed vehicles", text: "Every ride in a licensed vehicle.", suggested: false },
  { icon: "user-round-check", title: "Professional drivers", text: "Courteous, experienced chauffeurs.", suggested: false },
  { icon: "sparkles", title: "Premium service", text: "Polished from pickup to drop-off.", suggested: false },
  { icon: "zap", title: "Instant confirmation", text: "Know your ride is secured.", suggested: false },
];

export const whyChooseUs: Highlight[] = [
  {
    icon: "clock",
    title: "Punctual pickups",
    text: "Your driver arrives on time and ensures a smooth journey.",
    suggested: false,
  },
  {
    icon: "user-round-check",
    title: "Professional drivers",
    text: "Calm, courteous chauffeurs who know the way.",
    suggested: false,
  },
  {
    icon: "badge-check",
    title: "Licensed vehicles",
    text: "Premium vehicles for every group size.",
    suggested: false,
  },
  {
    icon: "plane",
    title: "Flight monitoring", // OWNER_TO_CONFIRM
    text: "We keep an eye on your arrival so your pickup stays on track.",
    suggested: true,
  },
  {
    icon: "handshake",
    title: "Meet-and-greet", // OWNER_TO_CONFIRM
    text: "A friendly chauffeur ready to help with your bags.",
    suggested: true,
  },
  {
    icon: "glass-water",
    title: "Bottled water", // OWNER_TO_CONFIRM
    text: "A small touch of comfort on board.",
    suggested: true,
  },
];

/** Shown as an extra note under the points above. OWNER_TO_CONFIRM */
export const whyChooseUsExtra: Highlight = {
  icon: "baby",
  title: "Child seats on request", // OWNER_TO_CONFIRM
  text: "Tell us when you book and we will arrange it.",
  suggested: true,
};
