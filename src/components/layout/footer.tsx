import Link from "next/link";
import { Droplets, MapPin, Phone, Mail } from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { Container } from "@/components/ui/container";
import { navLinks, footerLegalLinks, siteConfig } from "@/lib/site-config";

const socialLinks = [
  { href: siteConfig.social.facebook, icon: FaFacebookF, label: "Facebook" },
  { href: siteConfig.social.instagram, icon: FaInstagram, label: "Instagram" },
  { href: siteConfig.social.twitter, icon: FaXTwitter, label: "Twitter" },
  { href: siteConfig.social.youtube, icon: FaYoutube, label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-border-soft bg-ink-950 text-ink-200">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.06]" />
      <Container className="relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-bold text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 text-white shadow-lg shadow-brand-600/30">
                <Droplets className="h-5 w-5" />
              </span>
              {siteConfig.shortName}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-400">
              {siteConfig.description} Trusted by thousands of drivers across Austin for
              premium wash and detailing services.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-ink-200 transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/60 hover:text-brand-300"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-ink-400 transition-colors hover:text-brand-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Legal
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {footerLegalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-ink-400 transition-colors hover:text-brand-300">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/booking" className="text-ink-400 transition-colors hover:text-brand-300">
                  Book an Appointment
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-ink-400">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                {siteConfig.address.full}
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-brand-400" />
                <a href={siteConfig.phoneHref} className="hover:text-brand-300">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-brand-400" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-300">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-ink-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>Designed with care for drivers who expect the best.</p>
        </div>
      </Container>
    </footer>
  );
}
