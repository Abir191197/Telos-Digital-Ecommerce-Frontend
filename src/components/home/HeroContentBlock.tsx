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

export function HeroContentBlock() {
  return (
    <div className="md:col-span-7 space-y-4 sm:space-y-6 text-left">
      {/* Top Badge */}
      <m.div
        variants={itemVariants}
        className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-400 backdrop-blur-md"
      >
        <span className="inline-flex rounded-full h-2 w-2 bg-amber-500" />
        <span className="tracking-wider uppercase text-[10px] font-bold">
          Bangladesh&apos;s Marketplace
        </span>
      </m.div>

      {/* Main Heading */}
      <m.h1
        variants={itemVariants}
        className="text-2xl xs:text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] text-zinc-950 dark:text-white"
      >
        Next-Gen Shopping <br className="hidden sm:inline" />
        with{" "}
        <span className="bg-gradient-to-r from-amber-500 via-amber-500 to-orange-500 dark:from-amber-400 dark:via-amber-400 dark:to-amber-500 bg-clip-text text-transparent inline-block font-extrabold">
          Telos Cart
        </span>
      </m.h1>

      {/* Subtitle */}
      <m.p
        variants={itemVariants}
        className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-sm leading-relaxed font-medium"
      >
        Authentic Tech, Curated Lifestyle & Instant COD Delivery across 64 districts
      </m.p>

      {/* Trust Guarantee Badges */}
      <m.div variants={itemVariants} className="flex items-center gap-4 sm:gap-5 pt-1">
        <div>
          <div className="text-base sm:text-lg font-bold text-amber-600 dark:text-amber-400 tracking-tight leading-none">
            COD
          </div>
          <div className="text-[9px] sm:text-[10px] font-semibold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider pt-1 whitespace-nowrap">
            Pay on Delivery
          </div>
        </div>
        <div className="h-7 w-px bg-amber-500/30" />
        <div>
          <div className="text-base sm:text-lg font-bold text-amber-600 dark:text-amber-400 tracking-tight leading-none">
            Verified
          </div>
          <div className="text-[9px] sm:text-[10px] font-semibold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider pt-1 whitespace-nowrap">
            Official Brands
          </div>
        </div>
        <div className="h-7 w-px bg-amber-500/30" />
        <div>
          <div className="text-base sm:text-lg font-bold text-amber-600 dark:text-amber-400 tracking-tight leading-none">
            7-Day
          </div>
          <div className="text-[9px] sm:text-[10px] font-semibold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider pt-1 whitespace-nowrap">
            Easy Returns
          </div>
        </div>
      </m.div>

      {/* CTA Action Buttons */}
      <m.div variants={itemVariants} className="flex flex-wrap items-center gap-3 pt-2">
        <Link
          href={ROUTES.PRODUCTS}
          className="inline-flex h-10 items-center gap-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold pl-5 pr-1.5 text-xs sm:text-sm shadow-sm hover:-translate-y-0.5 active:scale-95 transition-all group"
        >
          <span>Shop Now</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-950 text-amber-400 transition-transform duration-200 group-hover:translate-x-0.5 shadow-sm">
            <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
          </span>
        </Link>

        <Link
          href={ROUTES.CATEGORIES}
          className="inline-flex h-10 items-center rounded-full bg-white/85 hover:bg-amber-500/15 dark:bg-zinc-800/85 dark:hover:bg-amber-500/20 text-zinc-900 dark:text-zinc-100 hover:text-amber-700 dark:hover:text-amber-400 font-semibold px-5 text-xs sm:text-sm shadow-xs backdrop-blur-md active:scale-95 transition-all"
        >
          <span>Browse Categories</span>
        </Link>
      </m.div>
    </div>
  );
}
