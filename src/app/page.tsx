import { Hero } from "@/components/home/hero";
import { WhyChooseStrip } from "@/components/home/why-choose-strip";
import { ServicesPreview } from "@/components/home/services-preview";
import { TestimonialsPreview } from "@/components/home/testimonials-preview";
import { CtaBanner } from "@/components/home/cta-banner";

export default function Home() {
  return (
    <>
      <Hero />
      <WhyChooseStrip />
      <ServicesPreview />
      <TestimonialsPreview />
      <CtaBanner />
    </>
  );
}
