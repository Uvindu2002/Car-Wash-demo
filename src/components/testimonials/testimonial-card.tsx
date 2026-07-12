import { Quote } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { RatingStars } from "@/components/ui/rating-stars";
import type { Testimonial } from "@/data/testimonials";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <GlassCard className="flex h-full flex-col p-7">
      <Quote className="h-8 w-8 text-brand-300" />
      <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-600 dark:text-ink-200">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-6 flex items-center gap-3 border-t border-border-soft pt-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 font-display text-sm font-semibold text-white">
          {testimonial.initials}
        </span>
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold">{testimonial.name}</p>
          <p className="truncate text-xs text-ink-400">{testimonial.location}</p>
        </div>
        <RatingStars rating={testimonial.rating} size={14} className="ml-auto" />
      </div>
    </GlassCard>
  );
}
