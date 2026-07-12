import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ServiceCard } from "@/components/services/service-card";
import { CtaBanner } from "@/components/home/cta-banner";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Explore Crystal Shine Car Wash's full menu of services — from basic exterior washes to full detailing, ceramic coating, and headlight restoration.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="A service for every stage of care"
        description="Mix and match individual services or choose a full package — every job is backed by our satisfaction guarantee."
      />
      <section className="py-24">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={(i % 3) * 0.08}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <CtaBanner />
    </>
  );
}
