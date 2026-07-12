import { Container } from "@/components/ui/container";
import { GlowOrb } from "@/components/ui/decor";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden bg-ink-950 py-24 text-white sm:py-28", className)}>
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.07]" />
      <GlowOrb className="pointer-events-none absolute -left-20 -top-20 h-72 w-72" />
      <GlowOrb className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 opacity-70" />
      <Container className="relative text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-200">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
          {eyebrow}
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-balance font-display text-4xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mx-auto mt-5 max-w-2xl text-balance text-white/70">{description}</p>
        ) : null}
      </Container>
    </section>
  );
}
