"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { LazyMotion, domAnimation, m, type Variants } from "framer-motion";
import { ROUTES } from "@/constants";

const bannerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export function FlagshipCampaignBanner() {
  return (
    <LazyMotion features={domAnimation}>
      <m.section
        variants={bannerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        aria-label="Pro Workstations Campaign"
        className="relative w-full overflow-hidden rounded-3xl bg-[#050506] text-white"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 items-center">
          {/* Left Editorial Copy & Actions */}
          <div className="relative z-10 md:col-span-6 lg:col-span-6 p-6 sm:p-8 lg:p-10 lg:pl-12 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>Pro Workstations · Official Launch Offer</span>
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight leading-[1.12] text-white">
              Built for Deep Work.
              <br className="hidden sm:inline" /> Priced for Creators.
            </h2>

            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-md">
              Authorized MacBook, XPS, and Yoga workstations with verifiable
              Bangladesh warranty, official invoicing, and 24–48h insured delivery.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={ROUTES.CATEGORY_DETAIL("laptops-macbooks")}
                className="group inline-flex h-10 sm:h-11 items-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 px-5 text-xs sm:text-sm font-bold transition-colors"
              >
                <span>Shop Workstations</span>
                <ArrowUpRight className="h-4 w-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href={ROUTES.FLASH_DEALS}
                className="inline-flex h-10 sm:h-11 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white px-5 text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>View Flash Deals</span>
              </Link>
            </div>
          </div>

          {/* Right Framed Studio Hardware Visual (Uncropped Full Silhouette) */}
          <div className="relative md:col-span-6 lg:col-span-6 flex items-center justify-center px-6 pb-6 md:py-4 md:pr-8 lg:pr-10">
            <div className="relative w-full max-w-[440px] aspect-[16/10]">
              <Image
                src="/images/campaigns/flagship-laptop.jpg"
                alt="Flagship silver aluminum workstation laptop"
                fill
                sizes="(max-width: 768px) 92vw, 440px"
                className="object-contain object-center select-none"
              />
              {/* Edge feathering so black studio backdrop melts into #050506 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_62%,#050506_100%)]"
              />
            </div>
          </div>
        </div>
      </m.section>
    </LazyMotion>
  );
}
