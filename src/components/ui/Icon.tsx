import {
  BadgeCheck,
  Baby,
  Clock,
  GlassWater,
  Handshake,
  Plane,
  Sparkles,
  UserRoundCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/data/highlights";

const icons: Record<IconName, LucideIcon> = {
  "badge-check": BadgeCheck,
  "user-round-check": UserRoundCheck,
  sparkles: Sparkles,
  zap: Zap,
  clock: Clock,
  plane: Plane,
  handshake: Handshake,
  "glass-water": GlassWater,
  baby: Baby,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Component = icons[name];
  return <Component className={className} aria-hidden="true" strokeWidth={1.5} />;
}
