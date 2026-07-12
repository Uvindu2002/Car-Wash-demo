import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { OurStory } from "@/components/about/our-story";
import { MissionVision } from "@/components/about/mission-vision";
import { WhyChooseStrip } from "@/components/home/why-choose-strip";
import { CtaBanner } from "@/components/home/cta-banner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Crystal Shine Car Wash's story, mission, and the experienced team behind Austin's premium car care service.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Passionate about cars, obsessed with detail"
        description="For 8 years, Crystal Shine Car Wash has combined skilled hands, premium products, and eco-conscious methods to keep vehicles across Austin looking their absolute best."
      />
      <OurStory />
      <MissionVision />
      <WhyChooseStrip />
      <CtaBanner />
    </>
  );
}
