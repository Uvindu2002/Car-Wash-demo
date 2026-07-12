import { Users, Leaf, Gem, Clock } from "lucide-react";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const points = [
  {
    icon: Users,
    title: "Experienced Professionals",
    description: "Our detailers are trained and certified with years of hands-on experience.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Methods",
    description: "Biodegradable soaps and a water reclamation system reduce environmental impact.",
  },
  {
    icon: Gem,
    title: "Premium Products",
    description: "We use professional-grade products trusted by luxury dealerships.",
  },
  {
    icon: Clock,
    title: "Fast & Reliable",
    description: "On-time service with flexible booking that fits your schedule.",
  },
];

export function WhyChooseStrip() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          eyebrow="Why Crystal Shine"
          title="Care that shows in every detail"
          description="We combine expert technique, premium products, and genuine care to deliver results you can see and feel."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point, i) => (
            <Reveal key={point.title} delay={i * 0.08}>
              <GlassCard className="h-full p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 text-white shadow-lg shadow-brand-600/25">
                  <point.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold">{point.title}</h3>
                <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">{point.description}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
