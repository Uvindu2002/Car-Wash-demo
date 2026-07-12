import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { RatingStars } from "@/components/ui/rating-stars";
import { TestimonialCard } from "@/components/testimonials/testimonial-card";
import { TestimonialsCarousel } from "@/components/testimonials/testimonials-carousel";
import { CtaBanner } from "@/components/home/cta-banner";
import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Customer Testimonials",
  description:
    "Read what customers have to say about Crystal Shine Car Wash's service, quality, and attention to detail.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="What our customers are saying"
        description="Join thousands of satisfied drivers who trust Crystal Shine with their vehicles."
      />

      <section className="pt-24">
        <Container>
          <Reveal className="mx-auto flex max-w-md flex-col items-center gap-2 text-center">
            <RatingStars rating={siteConfig.rating.value} size={26} />
            <p className="font-display text-3xl font-bold">{siteConfig.rating.value} / 5</p>
            <p className="text-sm text-ink-400">
              Based on {siteConfig.rating.count.toLocaleString()}+ verified reviews
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <TestimonialsCarousel testimonials={testimonials} />
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, i) => (
              <Reveal key={testimonial.name} delay={(i % 3) * 0.08}>
                <TestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
