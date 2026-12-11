"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Tag } from "lucide-react";
import { cn } from "@/lib/utils";

export interface HeroSlide {
  id: string;
  badge: string;
  badgeIcon?: React.ElementType;
  title: string;
  highlight: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
  accentColor: string;
  tag: string;
  imageSrc: string;
  imageAlt: string;
  shopName: string;
  price: string;
}

interface HeroSlideShowcaseProps {
  activeSlide: HeroSlide;
  slides: HeroSlide[];
  currentSlideIndex: number;
  onSelectSlide: (index: number) => void;
}

export function HeroSlideShowcase({
  activeSlide,
  slides,
  currentSlideIndex,
  onSelectSlide,
}: HeroSlideShowcaseProps) {
  return (
    <div className="md:col-span-5 flex justify-center md:justify-end md:self-stretch">
      <div className="relative w-full md:max-w-[304px] md:h-full flex flex-col justify-between rounded-2xl sm:rounded-3xl bg-white/45 dark:bg-zinc-900/50 backdrop-blur-2xl p-4 sm:p-6 storefront-card border-0 hover:bg-white/55 dark:hover:bg-zinc-900/60 group">
        {/* Ambient Glow Pedestal behind product */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 h-44 w-44 rounded-full bg-gradient-to-tr from-amber-400/30 to-rose-400/20 blur-2xl group-hover:scale-110 transition-transform duration-700"
        />

        {/* Top Bar: Store Badge & Tag Pill */}
        <div className="relative z-10 pointer-events-none flex items-center justify-between gap-2 pb-3">
          <div className="inline-flex min-w-0 items-center gap-1.5 rounded-full bg-white/90 dark:bg-zinc-800/90 px-2.5 py-1 text-[10px] font-semibold leading-none text-zinc-800 dark:text-zinc-200 shadow-xs">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
            <span className="truncate">{activeSlide.shopName}</span>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-500/15 dark:bg-amber-400/15 text-amber-800 dark:text-amber-300 font-bold uppercase tracking-wider px-2.5 py-1 text-[10px] leading-none">
            <Tag className="h-3 w-3 shrink-0" />
            <span>{activeSlide.tag}</span>
          </span>
        </div>

        {/* Floating Product Stage */}
        <div className="relative z-10 pointer-events-none aspect-[4/3] w-full my-auto flex items-center justify-center">
          <Image
            src={activeSlide.imageSrc}
            alt={activeSlide.imageAlt}
            fill
            priority
            sizes="304px"
            className="object-contain drop-shadow-[0_18px_25px_rgba(0,0,0,0.25)] transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-1"
          />
        </div>

        {/* Glass Info & Dots Footer (stretched link covers whole card except z-20 dots) */}
        <div className="mt-3 pt-3 border-t border-zinc-200/70 dark:border-zinc-800">
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <div className="relative z-10 pointer-events-none min-w-0 flex-1 text-left">
              <div className="text-[12px] font-semibold text-zinc-700 dark:text-zinc-300 truncate">
                {activeSlide.imageAlt}
              </div>
              <div className="flex items-baseline gap-1.5 sm:gap-2">
                <span className="text-lg sm:text-xl font-bold tracking-tight tabular-nums text-zinc-950 dark:text-white">
                  {activeSlide.price}
                </span>
                <span className="text-[10px] sm:text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                  In Stock
                </span>
              </div>
            </div>

            <Link
              href={activeSlide.ctaLink}
              aria-label={`Explore ${activeSlide.imageAlt}`}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-amber-500 group-hover:bg-amber-400 text-zinc-950 font-bold px-3.5 sm:px-4 text-xs shadow-sm active:scale-95 transition-all after:content-[''] after:absolute after:inset-0 after:z-10"
            >
              <span className="relative z-10">Explore</span>
              <ArrowRight className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 stroke-[2.5]" />
            </Link>
          </div>

          {/* Thumbnail / Indicator Dots Bar (24x24 WCAG 2.2 hit target above stretched link) */}
          <div className="relative z-20 flex items-center justify-center gap-0.5 pt-3">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => onSelectSlide(i)}
                aria-label={`Slide ${i + 1}: ${slide.badge}`}
                aria-current={i === currentSlideIndex ? "true" : undefined}
                className="flex h-6 min-w-6 -my-1.5 items-center justify-center cursor-pointer group/dot"
              >
                <span
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    i === currentSlideIndex
                      ? "w-6 bg-amber-500"
                      : "w-2 bg-zinc-400 dark:bg-zinc-600 group-hover/dot:bg-zinc-500"
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
