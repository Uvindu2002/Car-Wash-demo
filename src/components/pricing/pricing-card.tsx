import { Check, Star } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PricingPlan } from "@/data/pricing";

export function PricingCard({ plan }: { plan: PricingPlan }) {
  return (
    <GlassCard
      hover={false}
      className={cn(
        "relative flex h-full flex-col p-8 transition-all duration-300 hover:-translate-y-2",
        plan.popular &&
          "shimmer-border scale-100 border-brand-400/60 shadow-2xl shadow-brand-600/20 lg:scale-105"
      )}
    >
      {plan.popular && (
        <span className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white shadow-lg shadow-brand-600/40">
          <Star className="h-3.5 w-3.5" fill="currentColor" />
          Most Popular
        </span>
      )}
      <h3 className="font-display text-xl font-semibold">{plan.name}</h3>
      <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">{plan.description}</p>
      <div className="mt-6 flex items-baseline gap-1">
        <span className="font-display text-5xl font-bold text-brand-600 dark:text-brand-300">
          ${plan.price}
        </span>
        <span className="text-sm text-ink-400">/ service</span>
      </div>
      <ul className="mt-8 flex-1 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-600 dark:text-brand-300">
              <Check className="h-3.5 w-3.5" />
            </span>
            {feature}
          </li>
        ))}
      </ul>
      <Button
        href={`/booking?plan=${plan.name.toLowerCase().replace(/\s+/g, "-")}`}
        variant={plan.popular ? "primary" : "secondary"}
        className="mt-8 w-full"
      >
        Choose {plan.name}
      </Button>
    </GlassCard>
  );
}
