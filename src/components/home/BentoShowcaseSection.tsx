"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Layers } from "lucide-react";
import { m, LazyMotion, domAnimation, type Variants } from "framer-motion";
import { SectionHeader } from "@/components/shared";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/utils";

interface BentoItem {
  title: string;
  eyebrow: string;
  badge: string;
  description: string;
  href: string;
  image: string;
  gridSpan: string;
  featured?: boolean;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const tileVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.21, 0.47, 0.32, 0.98],
    },
  },
};

// 3 distinct departments with zero overlap against Workstation Banner & Audio Offer Card
const BENTO_ITEMS: BentoItem[] = [
  {
    title: "Esports & Console Gaming",
    eyebrow: "Pro Gaming Setup",
    badge: "Gaming Hub",
    description:
      "Next-gen consoles, low-latency wireless mice, mechanical keyboards, and surround headsets with official warranty.",
    href: ROUTES.CATEGORY_DETAIL("gaming-gear-consoles"),
    image: "/images/campaigns/bento-gaming.jpg",
    gridSpan:
      "col-span-1 sm:col-span-2 lg:col-span-2 lg:row-span-2 xl:col-span-3 xl:row-span-2 min-h-[320px] sm:min-h-[420px] lg:min-h-[440px]",
    featured: true,
  },
  {
    title: "Flagship Smartphones",
    eyebrow: "Official BD Warranty",
    badge: "Apple & Samsung",
    description:
      "Latest iPhone and Galaxy flagships with sealed box IMEI verification.",
    href: ROUTES.CATEGORY_DETAIL("smartphones-tablets"),
    image: "/images/campaigns/bento-smartphones.jpg",
    gridSpan: "col-span-1 lg:col-span-1 xl:col-span-2 min-h-[212px]",
  },
  {
    title: "AMOLED Smartwatches",
    eyebrow: "Health & Endurance",
    badge: "Wearables",
    description:
      "Biometric tracking, GPS precision, and multi-day battery life.",
    href: ROUTES.CATEGORY_DETAIL("smartwatches-wearables"),
    image: "/images/campaigns/bento-wearables.jpg",
    gridSpan: "col-span-1 lg:col-span-1 xl:col-span-2 min-h-[212px]",
  },
];

export function BentoShowcaseSection() {
  return (
    <LazyMotion features={domAnimation}>
      <section aria-label="Featured Collections" className="w-full">
        <SectionHeader
          eyebrow="Curated Hubs"
          eyebrowIcon={<Layers className="h-3.5 w-3.5 shrink-0" />}
          title="Featured Collections"
          subtitle="Dedicated hardware hubs tailored for gaming, mobile, and everyday wearables"
          action={{
            href: ROUTES.CATEGORIES,
            label: "All Categories",
            mobileLabel: "View All",
          }}
        />

        {/* Clean 3-Tile Asymmetric Editorial Grid (locks to 3-col lg / 5-col xl product grid below, 16px gap) */}
        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4"
        >
          {BENTO_ITEMS.map((item) => (
            <m.div
              key={item.title}
              variants={tileVariants}
              className={cn("flex flex-col", item.gridSpan)}
            >
              <Link
                href={item.href}
                className="group relative flex flex-1 flex-col justify-between overflow-hidden rounded-3xl border-0 bg-transparent p-6 sm:p-8 storefront-card hover:-translate-y-1 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                {/* Full-Bleed Photography with WCAG AAA Multi-Stop Contrast Scrim (zero dark bg bleed) */}
                <div className="absolute inset-0 z-0 overflow-hidden rounded-3xl">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes={
                      item.featured
                        ? "(max-width: 1024px) 100vw, 60vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    }
                    className="object-cover scale-[1.02] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    className={cn(
                      "absolute -inset-px",
                      item.featured
                        ? "bg-gradient-to-t from-zinc-950/90 via-zinc-950/35 via-50% to-transparent"
                        : "bg-gradient-to-r from-zinc-950/85 via-zinc-950/40 via-55% to-transparent"
                    )}
                  />
                </div>

                {/* Top Row: Borderless Obsidian Tag + Shadow-Only Hover Corner Arrow */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#18181b]/85 backdrop-blur-md px-3 py-1 text-[11px] font-bold uppercase tracking-wider leading-none text-zinc-100 shadow-xs">
                    {item.badge}
                  </span>

                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#18181b]/80 backdrop-blur-md text-white shadow-xs transition-all duration-200 group-hover:bg-amber-500 group-hover:text-zinc-950 group-hover:shadow-md"
                  >
                    <ArrowUpRight className="h-4 w-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Bottom Editorial Typography (Direct on Dark Negative Space — WCAG AAA) */}
                <div
                  className={cn(
                    "relative z-10 mt-auto space-y-1.5 pt-8",
                    item.featured ? "max-w-md" : "max-w-[60%]"
                  )}
                >
                  <span className="block text-[11px] font-bold uppercase tracking-wider leading-none text-amber-400">
                    {item.eyebrow}
                  </span>

                  <h3
                    className={cn(
                      "font-extrabold text-white tracking-tight leading-tight",
                      item.featured
                        ? "text-2xl sm:text-3xl"
                        : "text-lg sm:text-xl"
                    )}
                  >
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Link>
            </m.div>
          ))}
        </m.div>
      </section>
    </LazyMotion>
  );
}
