"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { LazyMotion, domAnimation, m, type Variants } from "framer-motion";
import { ROUTES } from "@/constants";

const bannerVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

const WORKSTATION_HIGHLIGHTS = [
  { value: "Official BD", label: "Brand warranty" },
  { value: "24–48h", label: "Insured courier" },
  { value: "Sealed Box", label: "Verified invoice" },
];

export function FlagshipCampaignBanner() {
  return (
    <LazyMotion features={domAnimation}>
      <m.section
        variants={bannerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        aria-label="Pro Workstations Campaign"
        className="relative w-full overflow-hidden rounded-3xl bg-[#18181b] text-white storefront-surface"
      >
        {/* 5-Column Swiss Grid (3 + 2 on xl, 2 + 1 on lg — matches Voucher, Bento & Product Grid seam) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-5 items-stretch">
          {/* Left 3 Columns: Editorial Copy, Specs Proof & Actions */}
          <div className="relative z-10 lg:col-span-2 xl:col-span-3 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <span className="block text-xs font-semibold text-amber-400">
                Pro workstations
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-[1.12] text-white">
                Built for deep work. Priced for creators.
              </h2>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-lg">
                Authorized MacBook, XPS, and Yoga workstations sourced directly
                through certified distributors across Bangladesh.
              </p>
            </div>

            {/* Structured Value Specs + CTAs */}
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4 pt-5 border-t border-white/10 max-w-lg">
                {WORKSTATION_HIGHLIGHTS.map((item) => (
                  <div key={item.label} className="space-y-0.5">
                    <div className="text-xs sm:text-sm font-bold text-white tabular-nums">
                      {item.value}
                    </div>
                    <div className="text-[11px] sm:text-xs text-zinc-400">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={ROUTES.CATEGORY_DETAIL("laptops-macbooks")}
                  className="group inline-flex h-11 items-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 px-6 text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>Shop workstations</span>
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <Link
                  href={ROUTES.FLASH_DEALS}
                  className="inline-flex h-11 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] text-white px-5 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>View flash deals</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right 2 Columns: Full-Scale Edge-Free Hardware Stage (mix-blend-lighten on #18181b + closest-side alpha mask) */}
          <div className="lg:col-span-1 xl:col-span-2 flex items-center justify-center px-4 pb-6 lg:p-6">
            <div
              className="relative w-full aspect-[16/10] mix-blend-lighten [mask-image:radial-gradient(closest-side,black_68%,transparent_100%)] [-webkit-mask-image:radial-gradient(closest-side,black_68%,transparent_100%)]"
            >
              <Image
                src="/images/campaigns/flagship-laptop.jpg"
                alt="Flagship silver aluminum workstation laptop"
                fill
                sizes="(max-width: 1024px) 92vw, 40vw"
                className="object-contain object-center select-none scale-[1.06]"
              />
            </div>
          </div>
        </div>
      </m.section>
    </LazyMotion>
  );
}
