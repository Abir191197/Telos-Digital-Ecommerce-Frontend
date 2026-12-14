"use client";

import React, { useCallback, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/utils";

const HERO_VOUCHER_CODE = "TELOS20";

export function HeroSidePromoCards() {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = useCallback(() => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(HERO_VOUCHER_CODE).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }, []);

  return (
    <div className="lg:col-span-3 lg:h-[416px] grid grid-cols-2 lg:flex lg:flex-col gap-2.5 sm:gap-4">
      {/* ── Card 1: Smoked Bronze Flash Sale Photo Overlay (Borderless) ── */}
      <Link
        href={ROUTES.FLASH_DEALS}
        className="group relative flex-1 min-h-[156px] sm:min-h-[192px] lg:min-h-0 flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border-0 bg-transparent p-3.5 sm:p-6 shadow-[0_12px_30px_-16px_rgba(38,24,12,0.32)] transition-transform duration-300 hover:-translate-y-0.5 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
      >
        {/* Full-Bleed Photography + Roasted Smoked Bronze Gradient Scrim */}
        <div className="absolute inset-0 z-0 overflow-hidden rounded-2xl sm:rounded-3xl">
          <Image
            src="/images/hero/hero-side-flash.jpg"
            alt="Flash sale smartwatch and wireless earbuds campaign"
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 38vw"
            className="object-cover scale-[1.02] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          <div
            aria-hidden="true"
            className="absolute -inset-px dark:hidden"
            style={{
              backgroundImage:
                "linear-gradient(105deg, rgba(38, 24, 12, 0.94) 0%, rgba(56, 34, 16, 0.68) 54%, rgba(245, 158, 11, 0.16) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute -inset-px hidden dark:block"
            style={{
              backgroundImage:
                "linear-gradient(105deg, rgba(58, 32, 12, 0.94) 0%, rgba(78, 42, 14, 0.68) 55%, rgba(245, 158, 11, 0.18) 100%)",
            }}
          />
        </div>

        {/* Top Row: Borderless Frosted Badge + Signal Amber Corner Arrow */}
        <div className="relative z-10 flex items-center justify-between gap-1.5 sm:gap-2">
          <span className="inline-flex items-center rounded-full bg-white/15 backdrop-blur-md px-2 py-1 sm:px-3 sm:py-1.5 text-[9px] sm:text-[11px] font-bold uppercase tracking-wider leading-none text-white">
            Flash Sale
          </span>

          <span
            aria-hidden="true"
            className="flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-amber-500 text-zinc-950 shadow-xs transition-all duration-200 group-hover:bg-amber-400 group-hover:scale-105"
          >
            <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>

        {/* Bottom Editorial Copy */}
        <div className="relative z-10 mt-auto pt-4 sm:pt-6 space-y-0.5 sm:space-y-1 max-w-[92%] sm:max-w-[66%]">
          <span className="block text-[9px] sm:text-[11px] font-bold uppercase tracking-wider leading-none text-amber-400 dark:text-amber-200 tabular-nums">
            Up to 35% Off
          </span>
          <h2 className="text-sm sm:text-xl font-extrabold text-white tracking-tight leading-tight">
            Daily Tech Drops
          </h2>
          <p className="text-[10px] sm:text-xs text-[#EAE0D5] leading-snug line-clamp-2">
            Limited-stock deals with official warranty.
          </p>
        </div>
      </Link>

      {/* ── Card 2: Sunlit Ivory Checkout Voucher Overlay (Light) / Deep Graphite (Dark) ── */}
      <button
        type="button"
        onClick={handleCopyCode}
        aria-label={`Copy promo code ${HERO_VOUCHER_CODE} for flat 20% off`}
        className="group relative flex-1 min-h-[156px] sm:min-h-[192px] lg:min-h-0 w-full text-left flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border-0 bg-transparent p-3.5 sm:p-6 shadow-[0_12px_30px_-16px_rgba(68,42,8,0.16)] dark:shadow-[0_14px_32px_-16px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:-translate-y-0.5 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
      >
        {/* Full-Bleed Photography + Sunlit Ivory (Light) / Smoked Graphite (Dark) Scrim */}
        <div className="absolute inset-0 z-0 overflow-hidden rounded-2xl sm:rounded-3xl">
          <Image
            src="/images/hero/hero-side-voucher.jpg"
            alt="Checkout voucher campaign with keyboard, mouse, and studio headphones"
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 38vw"
            className="object-cover scale-[1.02] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          <div
            aria-hidden="true"
            className="absolute -inset-px dark:hidden"
            style={{
              backgroundImage:
                "linear-gradient(105deg, rgba(254, 247, 232, 0.97) 0%, rgba(251, 236, 206, 0.86) 54%, rgba(251, 236, 206, 0.14) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute -inset-px hidden dark:block"
            style={{
              backgroundImage:
                "linear-gradient(105deg, rgba(24, 24, 28, 0.94) 0%, rgba(32, 32, 37, 0.68) 55%, rgba(24, 24, 28, 0.18) 100%)",
            }}
          />
        </div>

        {/* Top Row: Warm Amber-Tinted Frosted Badge + High-Contrast Copy Circle */}
        <div className="relative z-10 flex items-center justify-between gap-1.5 sm:gap-2">
          <span className="inline-flex items-center rounded-full bg-[#92400E]/12 dark:bg-white/14 backdrop-blur-md px-2 py-1 sm:px-3 sm:py-1.5 text-[9px] sm:text-[11px] font-bold uppercase tracking-wider leading-none text-[#92400E] dark:text-white truncate">
            Checkout Offer
          </span>

          <span
            aria-hidden="true"
            className={cn(
              "flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full backdrop-blur-md shadow-xs transition-all duration-200 group-hover:scale-105",
              copied
                ? "bg-emerald-600 text-white"
                : "bg-[#18181b] text-amber-400 group-hover:bg-amber-500 group-hover:text-zinc-950 dark:bg-white/14 dark:text-amber-400 dark:group-hover:bg-amber-500 dark:group-hover:text-zinc-950",
            )}
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2.8]" />
            ) : (
              <Copy className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2.2]" />
            )}
          </span>
        </div>

        {/* Bottom Editorial Copy */}
        <div className="relative z-10 mt-auto pt-4 sm:pt-6 space-y-0.5 sm:space-y-1 max-w-[92%] sm:max-w-[66%]">
          <span className="block text-[9px] sm:text-[11px] font-bold uppercase tracking-wider leading-none text-[#B45309] dark:text-amber-400 tabular-nums">
            Flat 20% Off
          </span>
          <h2 className="text-sm sm:text-xl font-extrabold text-[#17120C] dark:text-slate-50 tracking-tight leading-tight">
            Use Code{" "}
            <span className="font-mono tracking-wider">{HERO_VOUCHER_CODE}</span>
          </h2>
          <p
            className={cn(
              "text-[10px] sm:text-xs leading-snug line-clamp-2 transition-colors",
              copied
                ? "text-emerald-800 dark:text-emerald-300 font-semibold"
                : "text-[#574B3B] dark:text-zinc-300",
            )}
          >
            {copied
              ? "Code copied — apply at checkout!"
              : "Tap to copy · Instant checkout savings."}
          </p>
        </div>
      </button>
    </div>
  );
}
