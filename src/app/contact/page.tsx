import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { GlassCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/contact/contact-form";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Crystal Shine Car Wash — find our address, phone number, business hours, and send us a message.",
};

const socialLinks = [
  { href: siteConfig.social.facebook, icon: FaFacebookF, label: "Facebook" },
  { href: siteConfig.social.instagram, icon: FaInstagram, label: "Instagram" },
  { href: siteConfig.social.twitter, icon: FaXTwitter, label: "Twitter" },
  { href: siteConfig.social.youtube, icon: FaYoutube, label: "YouTube" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="We'd love to hear from you"
        description="Questions about a service, a booking, or feedback? Reach out any way that's convenient for you."
      />

      <section className="py-24">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-8">
            <Reveal>
              <GlassCard className="overflow-hidden" hover={false}>
                <iframe
                  title="Crystal Shine Car Wash location"
                  src={siteConfig.address.mapEmbedSrc}
                  className="h-72 w-full border-0 grayscale-[15%]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </GlassCard>
            </Reveal>

            <Reveal delay={0.1}>
              <GlassCard className="space-y-5 p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-300">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold">Address</p>
                    <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">
                      {siteConfig.address.full}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-300">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold">Phone</p>
                    <a href={siteConfig.phoneHref} className="mt-1 block text-sm text-ink-500 hover:text-brand-500 dark:text-ink-300">
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-300">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold">Email</p>
                    <a href={`mailto:${siteConfig.email}`} className="mt-1 block text-sm text-ink-500 hover:text-brand-500 dark:text-ink-300">
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-500/15 text-brand-600 dark:text-brand-300">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold">Business Hours</p>
                    <ul className="mt-1 space-y-0.5 text-sm text-ink-500 dark:text-ink-300">
                      {siteConfig.hours.map((h) => (
                        <li key={h.day} className="flex justify-between gap-6">
                          <span>{h.day}</span>
                          <span>{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex items-center gap-3 border-t border-border-soft pt-5">
                  {socialLinks.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-muted text-ink-500 transition-all hover:-translate-y-1 hover:text-brand-500 dark:text-ink-300"
                    >
                      <s.icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <GlassCard className="p-7 sm:p-10" hover={false}>
              <h2 className="font-display text-2xl font-bold">Send us a message</h2>
              <p className="mt-2 text-sm text-ink-500 dark:text-ink-300">
                Fill out the form and we&apos;ll respond within one business day.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </GlassCard>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
