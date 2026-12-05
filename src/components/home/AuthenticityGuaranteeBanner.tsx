"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { m, LazyMotion, domAnimation, type Variants } from "framer-motion";
import { ROUTES } from "@/constants";

const bannerVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.21, 0.47, 0.32, 0.98],
    },
  },
};

export function AuthenticityGuaranteeBanner() {
  return (
    <LazyMotion features={domAnimation}>
      <m.section
        variants={bannerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        aria-label="100% Genuine Guarantee"
        className="relative w-full overflow-hidden rounded-3xl bg-card border border-border/70 p-6 sm:p-8 shadow-xs"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
              <ShieldCheck className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>

            <div className="space-y-1">
              <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                100% Genuine Devices · Official Guarantee
              </span>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold tracking-tight text-foreground">
                Official Manufacturer Warranty Across Bangladesh
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-xl leading-relaxed">
                Every device on Telos Cart includes verifiable official serials, authentic retail packaging, and direct replacement assurance from authorized brand centers.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 self-start md:self-center">
            <Link
              href={ROUTES.ABOUT}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3 text-xs sm:text-sm font-semibold transition-colors group"
            >
              <span>Learn Authenticity Pledge</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </m.section>
    </LazyMotion>
  );
}

