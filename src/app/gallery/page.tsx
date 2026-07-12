import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { CtaBanner } from "@/components/home/cta-banner";
import { galleryItems } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Before & After Gallery",
  description:
    "See the Crystal Shine Car Wash difference — browse before and after results from our detailing, ceramic coating, and restoration services.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Real results, every time"
        description="Slide through a few of our favorite transformations. Click any card for a closer look."
      />
      <section className="py-24">
        <Container>
          <GalleryGrid items={galleryItems} />
        </Container>
      </section>
      <CtaBanner />
    </>
  );
}
