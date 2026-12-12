"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Camera, Headphones } from "lucide-react";
import { LazyMotion, domAnimation, m, type Variants } from "framer-motion";
import { ROUTES } from "@/constants";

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
          {/* Card 1: Anodized Graphite Editorial Category Campaign (Audio Upgrade Week) */}
          <m.div
            variants={cardVariants}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border-0 bg-[#18181b] text-white sm:min-h-[270px] storefront-card"
          >
            {/* Studio Audio Visual — Top showcase on mobile (< sm), Right stage on sm+ */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative flex items-center justify-center w-full h-[180px] pt-3 px-4 sm:absolute sm:inset-y-0 sm:right-0 sm:h-auto sm:w-[50%] sm:p-0 sm:pr-2 overflow-hidden mix-blend-lighten"
            >
              <div className="relative h-full w-full max-w-[260px] sm:max-w-none sm:h-auto sm:aspect-[4/3] [mask-image:radial-gradient(closest-side,black_66%,transparent_100%)] [-webkit-mask-image:radial-gradient(closest-side,black_66%,transparent_100%)]">
                <Image
                  src="/images/campaigns/audio-studio.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 640px) 75vw, (max-width: 1024px) 50vw, 360px"
                  className="object-contain object-center scale-[1.16] sm:scale-[1.12] transition-transform duration-500 ease-out group-hover:scale-[1.2] sm:group-hover:scale-[1.16]"
                />
              </div>
            </div>

            <div className="relative z-10 flex flex-col justify-between flex-1 px-5 pb-6 pt-2 sm:p-8 sm:max-w-[58%] space-y-5 sm:space-y-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  <Headphones className="h-3.5 w-3.5 shrink-0" />
                  <span>Audio Upgrade Week</span>
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white leading-tight">
                  Studio Sound, Zero Distractions
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  Up to 25% off flagship ANC headphones and wireless earbuds from
                  Sony, Apple, and Anker.
                </p>
              </div>

              <div>
                <Link
                  href={ROUTES.CATEGORY_DETAIL("audio-headphones")}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 px-5 text-xs font-bold transition-colors"
                >
                  <span>Shop Audio</span>
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </m.div>

          {/* Card 2: Anodized Graphite Editorial Category Campaign (Creator Cameras & Optics) */}
          <m.div
            variants={cardVariants}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border-0 bg-[#18181b] text-white sm:min-h-[270px] storefront-card"
          >
            {/* Studio Camera Visual — Top showcase on mobile (< sm), Right stage on sm+ */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative flex items-center justify-center w-full h-[180px] pt-3 px-4 sm:absolute sm:inset-y-0 sm:right-0 sm:h-auto sm:w-[50%] sm:p-0 sm:pr-2 overflow-hidden mix-blend-lighten"
            >
              <div className="relative h-full w-full max-w-[260px] sm:max-w-none sm:h-auto sm:aspect-[4/3] [mask-image:radial-gradient(closest-side,black_66%,transparent_100%)] [-webkit-mask-image:radial-gradient(closest-side,black_66%,transparent_100%)]">
                <Image
                  src="/images/campaigns/cameras-optics.jpg"
                  alt=""
                  fill
                  sizes="(max-width: 640px) 75vw, (max-width: 1024px) 50vw, 360px"
                  className="object-contain object-center scale-[1.06] sm:scale-100 transition-transform duration-500 ease-out group-hover:scale-[1.1] sm:group-hover:scale-[1.04]"
                />
              </div>
            </div>

            <div className="relative z-10 flex flex-col justify-between flex-1 px-5 pb-6 pt-2 sm:p-8 sm:max-w-[58%] space-y-5 sm:space-y-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  <Camera className="h-3.5 w-3.5 shrink-0" />
                  <span>Creator Optics</span>
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white leading-tight">
                  Mirrorless Gear, Pro Precision
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  Full-frame bodies, fast prime lenses, and stabilizers backed by
                  official Bangladesh service warranty.
                </p>
              </div>

              <div>
                <Link
                  href={ROUTES.CATEGORY_DETAIL("cameras-photography")}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 px-5 text-xs font-bold transition-colors"
                >
                  <span>Explore Cameras</span>
                  <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </m.div>
        </div>
      </m.section>
    </LazyMotion>
  );
}
