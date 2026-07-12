import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { PricingCard } from "@/components/pricing/pricing-card";
import { CtaBanner } from "@/components/home/cta-banner";
import { pricingPlans } from "@/data/pricing";

export const metadata: Metadata = {
  title: "Pricing Plans",
  description:
    "Simple, transparent pricing for Crystal Shine Car Wash — Basic, Premium, and Ultimate Detail packages to fit every budget.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple plans, honest pricing"
        description="No hidden fees, no surprises — just transparent pricing for the level of clean your car deserves."
      />
      <section className="py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-3 lg:items-center">
            {pricingPlans.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 0.1}>
                <PricingCard plan={plan} />
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-ink-400">
            Prices shown are starting rates and may vary based on vehicle size and condition.
          </p>
        </Container>
      </section>
      <CtaBanner />
    </>
  );
}
