import { Droplets, Sparkles, Armchair, Gem, ShieldCheck, Wrench, Lightbulb, SprayCan } from "lucide-react";
import type { Service } from "@/data/services";

const iconMap: Record<Service["icon"], React.ComponentType<{ className?: string }>> = {
  droplets: Droplets,
  sparkles: Sparkles,
  armchair: Armchair,
  gem: Gem,
  shield: ShieldCheck,
  wrench: Wrench,
  lightbulb: Lightbulb,
  spray: SprayCan,
};

export function ServiceIcon({ icon, className }: { icon: Service["icon"]; className?: string }) {
  const Icon = iconMap[icon];
  return <Icon className={className} />;
}
