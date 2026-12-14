"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatePresence, m } from "framer-motion";

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headlineTop: string;
  headlineBottom: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  productCaption: string;
  price: string;
  productLink: string;
  imageSrc: string;
  imageAlt: string;
}

interface HeroSlideShowcaseProps {
  slide: HeroSlide;
  direction?: number;
  reducedMotion?: boolean;
}

export function HeroSlideShowcase({
  slide,
  direction = 1,
  reducedMotion = false,
}: HeroSlideShowcaseProps) {
  return (
    <div className="relative order-first md:order-last md:col-span-5 flex flex-col justify-between min-h-[240px] sm:min-h-[272px] md:min-h-[332px] lg:min-h-0 h-full">
      {/* Centered Floating Hardware Stage (Steady Single-Color Canvas Behind) */}
      <div className="relative flex-1 flex items-center justify-center py-2">
        <div className="relative h-[180px] w-[220px] sm:h-[216px] sm:w-[260px] lg:h-[236px] lg:w-[280px]">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={slide.id}
              initial={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * 20, scale: 0.96 }
              }
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * -20, scale: 0.96 }
              }
              transition={{
                duration: reducedMotion ? 0.15 : 0.34,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative h-full w-full flex items-center justify-center"
            >
              <Link
                href={slide.productLink}
                aria-label={slide.productCaption}
                className="group/visual relative block h-full w-full"
              >
                <Image
                  src={slide.imageSrc}
                  alt={slide.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 768px) 240px, 300px"
                  className="object-contain select-none drop-shadow-[0_20px_24px_rgba(17,19,24,0.16)] dark:drop-shadow-[0_24px_30px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-out group-hover/visual:scale-105"
                />
              </Link>
            </m.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Minimal Synchronized Product Caption + Price + Quiet Arrow */}
      <div className="border-t border-[#17120C]/10 dark:border-white/10 pt-3 min-h-[52px]">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={`caption-${slide.id}`}
            initial={{ opacity: 0, y: reducedMotion ? 0 : 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reducedMotion ? 0 : -4 }}
            transition={{
              duration: reducedMotion ? 0.15 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Link
              href={slide.productLink}
              className="group/caption flex flex-col gap-0.5"
            >
              <span className="text-[11px] sm:text-xs text-[#574B3B] dark:text-[#B8AEA2] truncate group-hover/caption:text-[#17120C] dark:group-hover/caption:text-slate-50 transition-colors">
                {slide.productCaption}
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#17120C] dark:text-slate-50 tabular-nums">
                  {slide.price}
                </span>
                <ArrowRight className="h-4 w-4 text-[#574B3B] dark:text-[#B8AEA2] group-hover/caption:text-[#17120C] dark:group-hover/caption:text-slate-50 group-hover/caption:translate-x-1 transition-all shrink-0" />
              </div>
            </Link>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
