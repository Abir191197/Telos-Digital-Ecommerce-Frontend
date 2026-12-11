"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/constants";

const TRUST_METRICS = [
  { value: "COD", label: "Pay on Delivery" },
  { value: "Verified", label: "Official Brands" },
  { value: "7-Day", label: "Easy Returns" },
] as const;

export function HeroContentBlock() {
  return (
    <div className="md:col-span-7 flex flex-col gap-4 sm:gap-8 text-left">
      {/* Copy Group: Badge + H1 tightly coupled (8px), Subtitle (16px) */}
      <div className="space-y-3 sm:space-y-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 dark:bg-amber-400/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider leading-none text-amber-800 dark:text-amber-300 backdrop-blur-md">
            <span className="inline-flex rounded-full h-2 w-2 bg-amber-600 dark:bg-amber-400" />
            <span>Bangladesh&apos;s Marketplace</span>
          </div>

          <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] text-zinc-950 dark:text-white">
            Next-Gen Shopping <br className="hidden sm:inline" />
            with{" "}
            <span className="bg-gradient-to-r from-amber-700 via-amber-600 to-orange-700 dark:from-amber-400 dark:via-amber-300 dark:to-amber-500 bg-clip-text text-transparent inline-block font-extrabold">
              Telos Cart
            </span>
          </h1>
        </div>

        <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 max-w-md leading-relaxed font-medium">
          Authentic Tech, Curated Lifestyle &amp; Instant COD Delivery across 64
          districts
        </p>
      </div>

      {/* Trust Guarantee Strip */}
      <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] sm:flex sm:flex-wrap items-center gap-2 sm:gap-6">
        {TRUST_METRICS.map((metric, index) => (
          <React.Fragment key={metric.value}>
            {index > 0 && (
              <div
                aria-hidden="true"
                className="h-7 sm:h-8 w-px bg-amber-700/20 dark:bg-amber-400/25"
              />
            )}
            <div className="space-y-1 min-w-0">
              <div className="text-sm sm:text-lg font-extrabold text-amber-700 dark:text-amber-400 tracking-tight leading-none">
                {metric.value}
              </div>
              <div className="text-[9.5px] sm:text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider leading-tight truncate sm:whitespace-nowrap">
                {metric.label}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* CTA Action Buttons (44px accessible touch targets) */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-4">
        <Link
          href={ROUTES.PRODUCTS}
          className="inline-flex h-11 items-center justify-between sm:justify-start gap-2 sm:gap-3 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold pl-4 sm:pl-5 pr-1.5 text-xs sm:text-sm shadow-sm active:scale-95 transition-all whitespace-nowrap group"
        >
          <span>Shop Now</span>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-amber-400 transition-transform duration-200 group-hover:translate-x-0.5 shadow-sm">
            <ArrowRight className="h-4 w-4 stroke-[2.5]" />
          </span>
        </Link>

        <Link
          href={ROUTES.CATEGORIES}
          className="inline-flex h-11 items-center justify-center rounded-full bg-white/90 hover:bg-white dark:bg-zinc-800/90 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:text-amber-800 dark:hover:text-amber-300 font-semibold px-3 sm:px-5 text-xs sm:text-sm shadow-xs backdrop-blur-md active:scale-95 transition-all whitespace-nowrap"
        >
          <span>Browse Categories</span>
        </Link>
      </div>
    </div>
  );
}
