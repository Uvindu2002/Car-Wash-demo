import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TestimonialsCarousel } from "@/components/testimonials/testimonials-carousel";
import { testimonials } from "@/data/testimonials";

export function TestimonialsPreview() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by drivers across the city"
          description="Real feedback from real customers who trust Crystal Shine with their vehicles every week."
        />
        <div className="mt-14">
          <TestimonialsCarousel testimonials={testimonials} />
        </div>
      </Container>
    </section>
  );
}
