import { Target, Eye } from "lucide-react";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/reveal";

export function MissionVision() {
  return (
    <section className="bg-surface-muted py-24">
      <Container className="grid gap-6 sm:grid-cols-2">
        <Reveal>
          <GlassCard className="h-full p-9">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 text-white shadow-lg shadow-brand-600/25">
              <Target className="h-7 w-7" />
            </span>
            <h3 className="mt-6 font-display text-2xl font-bold">Our Mission</h3>
            <p className="mt-3 text-ink-500 dark:text-ink-300">
              To deliver a consistently spotless, damage-free clean for every vehicle we
              touch, using techniques and products that respect both your car and the
              environment.
            </p>
          </GlassCard>
        </Reveal>
        <Reveal delay={0.1}>
          <GlassCard className="h-full p-9">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 text-white shadow-lg shadow-brand-600/25">
              <Eye className="h-7 w-7" />
            </span>
            <h3 className="mt-6 font-display text-2xl font-bold">Our Vision</h3>
            <p className="mt-3 text-ink-500 dark:text-ink-300">
              To be the most trusted name in car care in every city we serve, known for
              craftsmanship, transparency, and an experience that feels genuinely premium.
            </p>
          </GlassCard>
        </Reveal>
      </Container>
    </section>
  );
}
