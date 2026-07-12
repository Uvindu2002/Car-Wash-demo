import { Clock } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { ServiceIcon } from "@/components/services/service-icon";
import type { Service } from "@/data/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <GlassCard className="relative flex h-full flex-col p-7">
      {service.featured && (
        <span className="absolute right-6 top-6 rounded-full bg-brand-500/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-600 dark:text-brand-300">
          Popular
        </span>
      )}
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 text-white shadow-lg shadow-brand-600/25">
        <ServiceIcon icon={service.icon} className="h-7 w-7" />
      </span>
      <h3 className="mt-5 font-display text-xl font-semibold">{service.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500 dark:text-ink-300">
        {service.description}
      </p>
      <div className="mt-6 flex items-center justify-between border-t border-border-soft pt-5">
        <div>
          <p className="font-display text-2xl font-bold text-brand-600 dark:text-brand-300">
            ${service.price}
            <span className="text-xs font-medium text-ink-400">+</span>
          </p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-400">
            <Clock className="h-3.5 w-3.5" />
            {service.duration}
          </p>
        </div>
        <Button href={`/booking?service=${service.slug}`} size="sm" variant="secondary">
          Book
        </Button>
      </div>
    </GlassCard>
  );
}
