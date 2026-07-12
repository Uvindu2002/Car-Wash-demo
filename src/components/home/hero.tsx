"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RatingStars } from "@/components/ui/rating-stars";
import { StatCounter } from "@/components/ui/stat-counter";
import { CarSilhouette, GlowOrb } from "@/components/ui/decor";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink-950 pb-28 pt-16 text-white sm:pt-20">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.07]" />
      <GlowOrb className="pointer-events-none absolute -left-24 top-10 h-96 w-96" />
      <GlowOrb className="pointer-events-none absolute -right-24 top-1/3 h-[28rem] w-[28rem] opacity-70" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-10">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-200"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Austin&apos;s Premium Auto Spa
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Premium Car Wash{" "}
            <span className="text-gradient bg-gradient-to-r from-brand-300 via-brand-400 to-white bg-clip-text">
              &amp; Detailing Services
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-balance text-lg text-white/70"
          >
            {siteConfig.description} From a quick exterior refresh to full ceramic
            protection, our expert team treats every vehicle like it&apos;s their own.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button href="/booking" size="lg">
              Book Now
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button href="/services" size="lg" variant="outline">
              View Services
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex items-center gap-4"
          >
            <RatingStars rating={siteConfig.rating.value} size={20} />
            <p className="text-sm text-white/70">
              <span className="font-semibold text-white">{siteConfig.rating.value}/5</span>{" "}
              from {siteConfig.rating.count.toLocaleString()}+ happy customers
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="glass animate-float relative overflow-hidden rounded-[2.5rem] p-6 sm:p-10">
            <CarSilhouette className="w-full drop-shadow-[0_30px_60px_rgba(47,96,238,0.35)]" />
            <div className="absolute -bottom-6 -right-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-400 to-brand-700 shadow-xl shadow-brand-600/40 sm:h-28 sm:w-28">
              <span className="text-center font-display text-xs font-bold uppercase leading-tight text-white">
                Ceramic
                <br />
                Ready
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative mx-auto mt-16 max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="glass grid grid-cols-1 divide-y divide-white/10 rounded-3xl sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
          {siteConfig.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1 px-6 py-7 text-center">
              <span className="font-display text-3xl font-bold text-white sm:text-4xl">
                <StatCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="text-sm text-white/60">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
