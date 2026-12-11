"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check, Copy, Headphones, Ticket } from "lucide-react";
import { LazyMotion, domAnimation, m, type Variants } from "framer-motion";
import { ROUTES } from "@/constants";

const PROMO_CODE = "WELCOME500";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export function DualOfferCampaignCards() {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <LazyMotion features={domAnimation}>
      <m.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        aria-label="Featured Store Offers"
        className="w-full"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
          {/* Card 1: Warm Sand Editorial Category Campaign (Audio Week) */}
          <m.div
            variants={cardVariants}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#f5efe6] dark:bg-zinc-900 min-h-[250px] sm:min-h-[270px] storefront-card"
          >
            {/* Right Studio Visual */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-full sm:w-[55%]"
            >
              <Image
                src="/images/campaigns/audio-week.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              {/* Soft Blend Scrim so Left Copy Keeps High Contrast */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#f5efe6] via-[#f5efe6]/90 sm:via-[#f5efe6]/55 to-transparent dark:from-zinc-900 dark:via-zinc-900/90 sm:dark:via-zinc-900/60 dark:to-transparent" />
            </div>

            <div className="relative z-10 flex flex-col justify-between h-full p-6 sm:p-8 max-w-sm space-y-5">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400">
                  <Headphones className="h-3.5 w-3.5 shrink-0" />
                  <span>Audio Upgrade Week</span>
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-white leading-tight">
                  Studio Sound, Zero Distractions
                </h3>
                <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  Up to 25% off flagship ANC headphones and wireless earbuds from
                  Sony, Apple, and Anker.
                </p>
              </div>

              <div>
                <Link
                  href={ROUTES.CATEGORY_DETAIL("audio-headphones")}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-zinc-950 hover:bg-zinc-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-zinc-950 px-5 text-xs font-bold transition-colors"
                >
                  <span>Shop Audio</span>
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </m.div>

          {/* Card 2: Obsidian Interactive Voucher & Free Express Delivery Card */}
          <m.div
            variants={cardVariants}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-zinc-950 text-white min-h-[250px] sm:min-h-[270px] p-6 sm:p-8"
          >
            {/* Subtle Ambient Warm Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-amber-500/15 blur-3xl"
            />

            <div className="relative z-10 space-y-2 max-w-md">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                <Ticket className="h-3.5 w-3.5 shrink-0" />
                <span>Sitewide Welcome Privilege</span>
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white leading-tight">
                ৳500 Instant Off + Free Express Delivery
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                Apply code at checkout on orders over ৳5,000. Enjoy 24h Dhaka
                express courier and nationwide insured delivery.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center gap-2.5 pt-5">
              <button
                type="button"
                onClick={handleCopyCode}
                aria-label={`Copy promo code ${PROMO_CODE}`}
                className="inline-flex h-10 items-center gap-2 rounded-full border border-dashed border-amber-400/50 bg-amber-500/12 hover:bg-amber-500/20 px-4 font-mono text-xs font-bold text-amber-300 transition-colors cursor-pointer"
              >
                <span>{PROMO_CODE}</span>
                {copied ? (
                  <span className="inline-flex items-center gap-1 text-emerald-400 font-sans">
                    <Check className="h-3.5 w-3.5" />
                    Copied
                  </span>
                ) : (
                  <Copy className="h-3.5 w-3.5 text-amber-400/80" />
                )}
              </button>

              <Link
                href={ROUTES.PRODUCTS}
                className="group inline-flex h-10 items-center gap-1.5 rounded-full bg-white hover:bg-zinc-200 text-zinc-950 px-5 text-xs font-bold transition-colors"
              >
                <span>Shop All Products</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </m.div>
        </div>
      </m.section>
    </LazyMotion>
  );
}
