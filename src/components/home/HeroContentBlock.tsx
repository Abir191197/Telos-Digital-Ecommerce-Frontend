"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/constants";
import { m, type Variants } from "framer-motion";

const easeCurve: [number, number, number, number] = [0.22, 1, 0.36, 1];

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: easeCurve,
    },
  },
};

const TRUST_METRICS = [
  { value: "COD", label: "Pay on Delivery" },
  { value: "Verified", label: "Official Brands" },
  { value: "7-Day", label: "Easy Returns" },
] as const;

export function HeroContentBlock() {
  return (
    <div className="md:col-span-7 flex flex-col gap-6 sm:gap-8 text-left">
      {/* Copy Group: Badge + H1 tightly coupled (8px), Subtitle (16px) */}
      <div className="space-y-4">
        <div className="space-y-2">
          <m.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 dark:bg-amber-400/15 px-3 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider leading-none text-amber-800 dark:text-amber-300 backdrop-blur-md"
          >
            <span className="inline-flex rounded-full h-2 w-2 bg-amber-600 dark:bg-amber-400" />
            <span>Bangladesh&apos;s Marketplace</span>
          </m.div>

          <m.h1
            variants={itemVariants}
            className="text-2xl xs:text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] text-zinc-950 dark:text-white"
          >
            Next-Gen Shopping <br className="hidden sm:inline" />
            with{" "}
            <span className="bg-gradient-to-r from-amber-700 via-amber-600 to-orange-700 dark:from-amber-400 dark:via-amber-300 dark:to-amber-500 bg-clip-text text-transparent inline-block font-extrabold">
              Telos Cart
            </span>
          </m.h1>
        </div>

        <m.p
          variants={itemVariants}
          className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 max-w-md leading-relaxed font-medium"
        >
          Authentic Tech, Curated Lifestyle &amp; Instant COD Delivery across 64
          districts
        </m.p>
      </div>

      {/* Trust Guarantee Strip */}
      <m.div
        variants={itemVariants}
        className="flex flex-wrap items-center gap-4 sm:gap-6"
      >
        {TRUST_METRICS.map((metric, index) => (
          <React.Fragment key={metric.value}>
            {index > 0 && (
              <div
                aria-hidden="true"
                className="h-8 w-px bg-amber-700/20 dark:bg-amber-400/25"
              />
            )}
            <div className="space-y-1">
              <div className="text-base sm:text-lg font-extrabold text-amber-700 dark:text-amber-400 tracking-tight leading-none">
                {metric.value}
              </div>
              <div className="text-[10px] sm:text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider leading-tight whitespace-nowrap">
                {metric.label}
              </div>
            </div>
          </React.Fragment>
        ))}
      </m.div>

      {/* CTA Action Buttons (44px accessible touch targets) */}
      <m.div
        variants={itemVariants}
        className="flex flex-wrap items-center gap-3 sm:gap-4"
      >
        <Link
          href={ROUTES.PRODUCTS}
          className="inline-flex h-11 items-center gap-3 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold pl-5 pr-1.5 text-xs sm:text-sm shadow-sm active:scale-95 transition-all group"
        >
          <span>Shop Now</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950 text-amber-400 transition-transform duration-200 group-hover:translate-x-0.5 shadow-sm">
            <ArrowRight className="h-4 w-4 stroke-[2.5]" />
          </span>
        </Link>

        <Link
          href={ROUTES.CATEGORIES}
          className="inline-flex h-11 items-center rounded-full bg-white/90 hover:bg-white dark:bg-zinc-800/90 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:text-amber-800 dark:hover:text-amber-300 font-semibold px-5 text-xs sm:text-sm shadow-xs backdrop-blur-md active:scale-95 transition-all"
        >
          <span>Browse Categories</span>
        </Link>
      </m.div>
    </div>
  );
}
