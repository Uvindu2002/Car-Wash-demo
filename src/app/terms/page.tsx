import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Read the terms and conditions for using ${siteConfig.name}'s services.`,
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: `By booking a service or using our website, you agree to these Terms & Conditions. If you do not agree, please do not use our services.`,
  },
  {
    title: "2. Appointments & Cancellations",
    body: "Appointments can be rescheduled or cancelled free of charge up to 4 hours before the scheduled time. Late cancellations or no-shows may be subject to a fee.",
  },
  {
    title: "3. Service Guarantee",
    body: "We stand behind the quality of our work. If you're not satisfied with a service, please notify our team before leaving the premises so we can make it right at no extra charge.",
  },
  {
    title: "4. Vehicle Condition",
    body: "Customers are responsible for removing valuable or fragile items from their vehicle prior to service. We are not liable for pre-existing damage, mechanical issues, or items left inside the vehicle.",
  },
  {
    title: "5. Pricing",
    body: "Listed prices are starting rates and may vary based on vehicle size, condition, and selected add-ons. Final pricing will always be confirmed with you before work begins.",
  },
  {
    title: "6. Payment",
    body: "Payment is due upon completion of service. We accept major credit and debit cards, digital wallets, and cash.",
  },
  {
    title: "7. Limitation of Liability",
    body: `${siteConfig.name} is not liable for indirect or consequential damages arising from the use of our services, to the fullest extent permitted by law.`,
  },
  {
    title: "8. Changes to These Terms",
    body: "We may update these terms from time to time. Continued use of our services after changes are posted constitutes acceptance of the updated terms.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" description="Last updated: January 2026" />
      <section className="py-24">
        <Container className="max-w-3xl">
          <GlassCard className="space-y-8 p-8 sm:p-12" hover={false}>
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="font-display text-lg font-semibold">{section.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-500 dark:text-ink-300">
                  {section.body}
                </p>
              </div>
            ))}
          </GlassCard>
        </Container>
      </section>
    </>
  );
}
