import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { GlassCard } from "@/components/ui/glass-card";
import { CarSilhouette } from "@/components/ui/decor";
import { siteConfig } from "@/lib/site-config";

export function OurStory() {
  return (
    <section className="py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <GlassCard className="overflow-hidden p-8 sm:p-12" hover={false}>
            <CarSilhouette className="w-full" />
          </GlassCard>
        </Reveal>
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-700 dark:border-brand-800 dark:bg-brand-950/40 dark:text-brand-300">
              Our Story
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Built on a simple idea: your car deserves better
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-5 space-y-4 text-ink-500 dark:text-ink-300">
              <p>
                {siteConfig.name} started in a single-bay garage with one goal — give
                drivers a wash they could actually trust. Eight years later, we&apos;ve
                cleaned and detailed over 10,000 vehicles, built a loyal community of
                customers, and grown into Austin&apos;s go-to destination for premium car
                care.
              </p>
              <p>
                What hasn&apos;t changed is our attention to detail. Every wash, every
                polish, and every ceramic coat is still handled by trained professionals
                who treat your car the way they&apos;d treat their own.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
