import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { BookingForm } from "@/components/booking/booking-form";

export const metadata: Metadata = {
  title: "Book Now",
  description:
    "Book your car wash or detailing appointment online with Crystal Shine Car Wash in under a minute.",
};

export default function BookingPage() {
  return (
    <>
      <PageHero
        eyebrow="Book Now"
        title="Schedule your appointment"
        description="Fill out the form below and our team will have your car ready at the time that works for you."
      />
      <section className="py-24">
        <Container>
          <Suspense fallback={null}>
            <BookingForm />
          </Suspense>
        </Container>
      </section>
    </>
  );
}
