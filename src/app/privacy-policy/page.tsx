import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Read the privacy policy for ${siteConfig.name}.`,
};

const sections = [
  {
    title: "1. Information We Collect",
    body: "When you book an appointment, contact us, or use our website, we may collect your name, phone number, email address, vehicle details, and any notes you provide. We also collect standard technical information such as browser type and device information to keep our website secure and functional.",
  },
  {
    title: "2. How We Use Your Information",
    body: "We use your information to schedule and confirm appointments, respond to inquiries, send booking confirmations and reminders, and improve our services. We do not sell your personal information to third parties.",
  },
  {
    title: "3. Information Sharing",
    body: "We may share information with trusted service providers who help us operate our booking system and communications, and only to the extent necessary for them to perform those services. We may also disclose information if required by law.",
  },
  {
    title: "4. Data Security",
    body: "We implement reasonable administrative and technical safeguards to protect your information. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.",
  },
  {
    title: "5. Cookies",
    body: "Our website may use cookies to remember your preferences, such as your dark mode setting, and to understand how visitors use our site. You can disable cookies in your browser settings at any time.",
  },
  {
    title: "6. Your Choices",
    body: `You may request access to, correction of, or deletion of your personal information by contacting us at ${siteConfig.email}.`,
  },
  {
    title: "7. Changes to This Policy",
    body: "We may update this privacy policy from time to time. Changes will be posted on this page with an updated revision date.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" description="Last updated: January 2026" />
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
