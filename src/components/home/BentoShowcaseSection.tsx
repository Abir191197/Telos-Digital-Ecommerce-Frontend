"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Layers } from "lucide-react";
import { m, LazyMotion, domAnimation, type Variants } from "framer-motion";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/utils";

interface BentoItem {
  title: string;
  badge: string;
  badgeColor: string;
  description: string;
  href: string;
  image: string;
  tagline: string;
  gridSpan: string;
  priceHint?: string;
  ctaText: string;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const tileVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 24,
      stiffness: 260,
    },
  },
};

const BENTO_ITEMS: BentoItem[] = [
  {
    title: "Esports & Pro Gaming Arena",
    badge: "Hot Zone",
    badgeColor: "bg-rose-600 text-white",
    description:
      "Mechanical boards, ultra-lightweight 8K wireless mice, 7.1 headsets & RTX consoles.",
    href: ROUTES.CATEGORY_DETAIL("gaming-gear-consoles"),
    image:
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1200&q=80",
    tagline: "Up to 35% OFF Gear",
    gridSpan:
      "col-span-1 sm:col-span-2 lg:col-span-8 row-span-2 min-h-[368px] sm:min-h-[464px]",
    priceHint: "Starts from ৳2,499",
    ctaText: "Explore Battle Arena",
  },
  {
    title: "Flagship Apple & Samsung",
    badge: "Official BD",
    badgeColor: "bg-zinc-950/90 text-white",
    description:
      "iPhone 16 Pro Max & Galaxy S24 Ultra with verified brand warranty.",
    href: ROUTES.CATEGORY_DETAIL("smartphones-tablets"),
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
    tagline: "Official Warranty",
    gridSpan:
      "col-span-1 sm:col-span-1 lg:col-span-4 row-span-1 min-h-[240px] sm:min-h-[256px]",
    ctaText: "Browse Phones",
  },
  {
    title: "Audiophile & ANC Sound",
    badge: "Hi-Res Audio",
    badgeColor: "bg-purple-600 text-white",
    description: "Sony, Bose & Sennheiser noise-cancelling headphones.",
    href: ROUTES.CATEGORY_DETAIL("audio-headphones"),
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    tagline: "Studio Clarity",
    gridSpan:
      "col-span-1 sm:col-span-1 lg:col-span-4 row-span-1 min-h-[240px] sm:min-h-[256px]",
    ctaText: "Discover Audio",
  },
  {
    title: "Ultrabooks & MacBooks",
    badge: "Peak Speed",
    badgeColor: "bg-blue-600 text-white",
    description:
      "Apple M3/M4 chips and Intel Core Ultra workstations for coding & creator workflows.",
    href: ROUTES.CATEGORY_DETAIL("laptops-macbooks"),
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80",
    tagline: "Fast Same-Day Courier",
    gridSpan:
      "col-span-1 sm:col-span-1 lg:col-span-6 row-span-1 min-h-[256px] sm:min-h-[272px]",
    priceHint: "From ৳58,000",
    ctaText: "Shop Laptops",
  },
  {
    title: "AMOLED Smartwatches",
    badge: "Health & GPS",
    badgeColor: "bg-emerald-700 text-white",
    description:
      "All-day biometric tracking, ECG, SpO2 & multi-day endurance batteries.",
    href: ROUTES.CATEGORY_DETAIL("smartwatches-wearables"),
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    tagline: "Next-Gen Mobility",
    gridSpan:
      "col-span-1 sm:col-span-1 lg:col-span-6 row-span-1 min-h-[256px] sm:min-h-[272px]",
    priceHint: "Starts at ৳3,200",
    ctaText: "View Wearables",
  },
];

export function BentoShowcaseSection() {
  return (
    <LazyMotion features={domAnimation}>
      <section aria-label="Curated Lifestyle Collections" className="w-full">
        {/* Section Header (8-pt rhythm) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
                Featured Collections &amp; Lifestyle
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 dark:bg-amber-400/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider leading-none text-amber-800 dark:text-amber-300">
                <Layers className="h-3 w-3 shrink-0" />
                <span>Hand-Picked</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
              Dynamic curated hubs tailored for work, gaming, sound, and mobility
            </p>
          </div>

          <Link
            href={ROUTES.CATEGORIES}
            className="inline-flex h-10 sm:h-11 items-center gap-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold pl-4 sm:pl-5 pr-1.5 text-xs sm:text-sm shadow-sm transition-all duration-200 self-start sm:self-auto shrink-0 group active:scale-95"
          >
            <span>All 250+ Categories</span>
            <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-zinc-950 text-amber-400 transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2.5]" />
            </span>
          </Link>
        </div>

        {/* Multi-Height & Multi-Weight Bento Grid (12 Columns, 16px 8-pt gap) */}
        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4"
        >
          {BENTO_ITEMS.map((item, idx) => (
            <m.div
              key={item.title}
              variants={tileVariants}
              className={cn("flex flex-col", item.gridSpan)}
            >
              <Link
                href={item.href}
                className="group relative flex flex-1 flex-col justify-between gap-4 overflow-hidden rounded-2xl sm:rounded-3xl border-0 bg-card p-4 sm:p-6 storefront-card hover:-translate-y-1 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                {/* Background Image with Balanced Vignette */}
                <div className="absolute inset-0 z-0 overflow-hidden bg-muted/40">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 66vw"
                    className="object-cover scale-[1.01] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
                </div>

                {/* Top Row Badges (Unified 8-pt Pill Geometry) */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full px-2.5 py-1 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider leading-none shadow-sm",
                      item.badgeColor
                    )}
                  >
                    {item.badge}
                  </span>

                  {item.priceHint && (
                    <span className="inline-flex items-center rounded-full bg-white/95 dark:bg-zinc-950/85 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold leading-none text-zinc-950 dark:text-zinc-100 shadow-xs tabular-nums">
                      {item.priceHint}
                    </span>
                  )}
                </div>

                {/* Transparent Liquid Glass Capsule (WCAG AA/AAA via bottom scrim + light text) */}
                <div className="relative z-10 mt-auto rounded-xl sm:rounded-2xl overflow-hidden bg-white/14 dark:bg-black/25 backdrop-blur-xl backdrop-saturate-150 p-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.32),0_10px_28px_-6px_rgba(0,0,0,0.35)]">
                  <div className="space-y-1">
                    <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider leading-none text-amber-300">
                      {item.tagline}
                    </span>

                    <h3
                      className={cn(
                        "font-extrabold text-white tracking-tight leading-snug drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]",
                        idx === 0
                          ? "text-lg sm:text-xl lg:text-2xl"
                          : "text-sm sm:text-base"
                      )}
                    >
                      {item.title}
                    </h3>

                    <p
                      className={cn(
                        "text-xs text-zinc-100 font-medium leading-snug",
                        idx === 0 ? "line-clamp-2" : "line-clamp-1"
                      )}
                    >
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-3">
                    <span className="inline-flex h-8 sm:h-9 items-center gap-2 rounded-full bg-amber-500 group-hover:bg-amber-400 text-zinc-950 pl-3.5 pr-1 text-[11px] sm:text-xs font-bold shadow-sm transition-colors duration-200">
                      <span>{item.ctaText}</span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-950 text-amber-400">
                        <ArrowRight className="h-3.5 w-3.5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            </m.div>
          ))}
        </m.div>
      </section>
    </LazyMotion>
  );
}
