import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/services/service-card";
import { services } from "@/data/services";

export function ServicesPreview() {
  const featured = services.slice(0, 4);

  return (
    <section className="bg-surface-muted py-24">
      <Container>
        <SectionHeading
          eyebrow="Our Services"
          title="Detailing packages for every kind of clean"
          description="From a quick rinse to full ceramic protection, choose the service that fits your car and your schedule."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.08}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <Button href="/services" variant="dark" size="lg">
            View All Services
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
