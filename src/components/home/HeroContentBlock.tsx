"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, m } from "framer-motion";
import { ROUTES } from "@/constants";
import type { HeroSlide } from "./HeroSlideShowcase";

const TRUST_METRICS = [
  { value: "COD", label: "Pay on Delivery" },
  { value: "Verified", label: "Official Brands" },
  { value: "7-Day", label: "Easy Returns" },
] as const;

interface HeroContentBlockProps {
  slide: HeroSlide;
  reducedMotion?: boolean;
}

export function HeroContentBlock({
  slide,
  reducedMotion = false,
}: HeroContentBlockProps) {
  return (
    <div className="relative z-10 col-span-7 flex flex-col justify-center text-left min-w-0">
      <AnimatePresence mode="wait" initial={false}>
        <m.div
          key={`copy-${slide.id}`}
          initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
          transition={{
            duration: reducedMotion ? 0.15 : 0.34,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="space-y-2 sm:space-y-3"
        >
          <span className="inline-block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#B45309] dark:text-amber-400">
            {slide.eyebrow}
          </span>

          <h1 className="text-[22px] sm:text-4xl xl:text-[40px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#17120C] dark:text-slate-50">
            <span className="block">{slide.headlineTop}</span>
            <span className="block">{slide.headlineBottom}</span>
          </h1>

          <p className="text-xs sm:text-sm text-[#574B3B] dark:text-[#B8AEA2] leading-snug sm:leading-relaxed max-w-[340px] line-clamp-2 sm:line-clamp-none">
            {slide.subtitle}
          </p>
        </m.div>
      </AnimatePresence>
    </div>
  );
}

export function HeroTrustAndActions() {
  return (
    <div className="relative z-10 col-span-12 md:col-span-7 flex flex-col justify-end gap-3 sm:gap-5 text-left">
      {/* Steady Trust Guarantee Strip */}
      <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 sm:gap-x-5 pt-3 sm:pt-4 border-t border-[#17120C]/10 dark:border-white/10">
        {TRUST_METRICS.map((metric, index) => (
          <React.Fragment key={metric.value}>
            {index > 0 && (
              <div
                aria-hidden="true"
                className="h-6 sm:h-7 w-px bg-[#17120C]/12 dark:bg-white/12"
              />
            )}
            <div className="space-y-0.5 min-w-0">
              <div className="text-xs sm:text-base font-extrabold text-[#B45309] dark:text-amber-400 tracking-tight leading-none">
                {metric.value}
              </div>
              <div className="text-[9px] sm:text-[10px] font-semibold text-[#574B3B] dark:text-[#B8AEA2] uppercase tracking-wider leading-tight whitespace-nowrap">
                {metric.label}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* Compact Balanced Single-Row Action Bar */}
      <div className="flex flex-nowrap items-center gap-2 sm:gap-2.5">
        <Link
          href={ROUTES.PRODUCTS}
          className="group inline-flex h-8 sm:h-10 items-center justify-center gap-2 sm:gap-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 pl-3.5 sm:pl-5 pr-1 sm:pr-1.5 text-[11px] sm:text-sm font-bold shadow-xs active:scale-98 transition-all whitespace-nowrap"
        >
          <span>Shop Now</span>
          <span className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-full bg-[#18181b] text-amber-400 transition-transform duration-200 group-hover:scale-105">
            <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </Link>

        <Link
          href={ROUTES.CATEGORIES}
          className="inline-flex h-8 sm:h-10 items-center justify-center rounded-full bg-white/85 hover:bg-white dark:bg-white/10 dark:hover:bg-white/15 border-0 text-[#17120C] dark:text-slate-50 px-3.5 sm:px-4 text-[11px] sm:text-sm font-semibold shadow-2xs active:scale-98 transition-all whitespace-nowrap"
        >
          <span>Browse Categories</span>
        </Link>
      </div>
    </div>
  );
}
