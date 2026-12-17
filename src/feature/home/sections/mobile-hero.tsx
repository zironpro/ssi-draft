"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sun, ShieldCheck, Eye, Sparkles } from "lucide-react";

const mobileHighlights = [
  { label: "Heat Reduction", value: "Up to 82%", icon: Sun },
  { label: "Glare Control", value: "Crystal Views", icon: Sparkles },
  { label: "Privacy Shield", value: "Daytime View", icon: Eye },
  { label: "UV & Safety", value: "99% UV Block", icon: ShieldCheck },
];

export function MobileHero() {
  return (
    <section className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-[var(--color-obsidian)] px-5 pb-24 pt-28 md:hidden">
      {/* Background Visual */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero/mobile-hero.png"
          alt="Luxury glass villa with architectural solar window film at sunset"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Layered gradient scrims for crisp mobile legibility & navbar blend */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-[var(--color-obsidian)]/95" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center gap-6 text-center">


        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="flex flex-col items-center gap-3"
        >
          <h1 className="font-heading text-[36px] font-semibold uppercase leading-[1.05] tracking-[0.1em] text-white sm:text-[42px]">
            Engineered Glass <br />
            Protection.
          </h1>
          <p className="max-w-sm text-sm leading-relaxed text-white/85">
            Solar heat control, glare reduction, enhanced privacy, and certified
            anti-shatter window film installations across the UAE.
          </p>
        </motion.div>

        {/* Compact 2x2 Key Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="grid w-full grid-cols-2 gap-2.5"
        >
          {mobileHighlights.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center gap-1 rounded-xl border border-white/15 bg-black/50 px-3 py-3 text-center backdrop-blur-md"
            >
              <Icon className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white">
                {label}
              </p>
              <p className="text-[10px] text-white/70">{value}</p>
            </div>
          ))}
        </motion.div>

        {/* Mobile Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="flex w-full flex-col gap-3 pt-1 sm:flex-row sm:justify-center"
        >
          <Link
            href="/quote"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 font-button text-sm font-bold uppercase tracking-[0.14em] text-white shadow-lg transition-colors active:scale-[0.98]"
          >
            Get a Free Quote
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/products"
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 font-button text-sm font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md transition-colors active:scale-[0.98]"
          >
            Explore Products
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
