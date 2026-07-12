import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { Accordion } from "@/components/ui/accordion";
import { CtaBanner } from "@/components/home/cta-banner";
import { faqItems } from "@/data/faq";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Crystal Shine Car Wash's services, appointments, ceramic coating, payment, and cancellation policy.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        description="Can't find what you're looking for? Reach out to our team anytime."
      />
      <section className="py-24">
        <Container className="max-w-3xl">
          <Accordion items={faqItems} />
        </Container>
      </section>
      <CtaBanner />
    </>
  );
}
