"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Laptop } from "lucide-react";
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
        className="relative w-full overflow-hidden rounded-3xl bg-[#18181b] bg-[radial-gradient(ellipse_at_72%_52%,rgba(245,158,11,0.08),transparent_62%)] text-white storefront-surface"
      >
        {/* 12-Column Balanced Grid: 5-col copy + 7-col wide hardware stage eliminates dead center void */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Hardware Showcase Stage — First on mobile for instant visual hook, Right on desktop */}
          <div className="order-first lg:order-last lg:col-span-7 flex items-center justify-center px-3 pt-4 sm:px-6 sm:pt-6 lg:py-4 lg:pr-6 lg:pl-0">
            <div className="relative w-full h-[210px] sm:h-[280px] lg:h-[340px] xl:h-[380px] mix-blend-lighten [mask-image:radial-gradient(closest-side,black_76%,transparent_100%)] [-webkit-mask-image:radial-gradient(closest-side,black_76%,transparent_100%)]">
              <Image
                src="/images/campaigns/flagship-workstation.jpg"
                alt="Flagship creator workstation bundle with silver aluminum laptop, creative tablet with stylus, wireless mouse, external SSD, and studio headphones"
                fill
                sizes="(max-width: 1024px) 94vw, 56vw"
                className="object-cover object-bottom lg:object-contain lg:object-center select-none lg:scale-[1.06]"
              />
            </div>
          </div>

          {/* Copy, Proof Specs & Single-Row Actions — Below visual on mobile, Left 5 cols on desktop */}
          <div className="relative z-10 order-last lg:order-first lg:col-span-5 px-5 pb-6 pt-3 sm:px-8 sm:pb-8 sm:pt-4 lg:p-10 lg:pr-6 flex flex-col justify-between gap-5 sm:gap-6">
            <div className="space-y-2.5 sm:space-y-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                <Laptop className="h-3.5 w-3.5 shrink-0" />
                <span>Pro Workstations</span>
              </span>

              <h2 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold tracking-tight leading-[1.12] text-white">
                Built for deep work. Priced for creators.
              </h2>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-md">
                Authorized MacBook, XPS, and Yoga workstations sourced directly
                through certified distributors across Bangladesh.
              </p>
            </div>

            {/* Structured Value Specs + Single-Row Action Bar */}
            <div className="space-y-5">
              <div className="grid grid-cols-3 gap-2.5 sm:gap-4 pt-4 border-t border-white/10">
                {WORKSTATION_HIGHLIGHTS.map((item) => (
                  <div key={item.label} className="space-y-0.5 min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-white tabular-nums truncate">
                      {item.value}
                    </div>
                    <div className="text-[11px] sm:text-xs text-zinc-400 leading-tight">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Always stays on a single row across mobile & desktop */}
              <div className="flex flex-nowrap items-center gap-2 sm:gap-3">
                <Link
                  href={ROUTES.CATEGORY_DETAIL("laptops-macbooks")}
                  className="group flex-1 sm:flex-initial inline-flex h-10 sm:h-11 items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 px-3.5 sm:px-6 text-xs sm:text-sm font-bold whitespace-nowrap transition-colors"
                >
                  <span>Shop workstations</span>
                  <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <Link
                  href={ROUTES.FLASH_DEALS}
                  className="shrink-0 inline-flex h-10 sm:h-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] text-white px-3.5 sm:px-5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors"
                >
                  <span>
                    <span className="hidden sm:inline">View </span>
                    <span className="sm:hidden">Flash deals</span>
                    <span className="hidden sm:inline">flash deals</span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </m.section>
    </LazyMotion>
  );
}
