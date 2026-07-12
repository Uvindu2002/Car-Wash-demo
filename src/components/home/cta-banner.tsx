import { ArrowRight, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { GlowOrb } from "@/components/ui/decor";
import { siteConfig } from "@/lib/site-config";

export function CtaBanner() {
  return (
    <section className="pb-24">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-600 via-brand-700 to-ink-950 px-8 py-16 text-center text-white sm:px-16">
            <GlowOrb className="pointer-events-none absolute -left-16 -top-16 h-72 w-72" />
            <GlowOrb className="pointer-events-none absolute -bottom-20 -right-10 h-80 w-80 opacity-70" />
            <div className="relative">
              <h2 className="text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Ready for a spotless ride?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-balance text-white/75">
                Book your appointment in under a minute and let our team take care of the
                rest — your car will thank you.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Button href="/booking" size="lg" variant="outline" className="!border-white/40 hover:!bg-white hover:!text-brand-700">
                  Book Now
                  <ArrowRight className="h-5 w-5" />
                </Button>
                <Button href={siteConfig.phoneHref} size="lg" variant="secondary">
                  <Phone className="h-5 w-5" />
                  {siteConfig.phone}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
