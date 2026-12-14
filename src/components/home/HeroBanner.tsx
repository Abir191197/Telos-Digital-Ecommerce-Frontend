"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import { ROUTES } from "@/constants";
import { HeroSlideShowcase, type HeroSlide } from "./HeroSlideShowcase";
import { HeroContentBlock, HeroTrustAndActions } from "./HeroContentBlock";
import { HeroSidePromoCards } from "./HeroSidePromoCards";

export type { HeroSlide };

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "everyday-audio",
    eyebrow: "Discover Telos Cart",
    headlineTop: "Your everyday,",
    headlineBottom: "upgraded.",
    subtitle:
      "Authentic electronics, studio audio, and everyday gear — delivered across Bangladesh.",
    ctaText: "Start shopping",
    ctaLink: ROUTES.PRODUCTS,
    productCaption:
      "Titanium Studio ANC Headphones · Spatial Wireless Audio",
    price: "৳24,990",
    productLink: ROUTES.CATEGORY_DETAIL("audio-headphones"),
    imageSrc: "/images/hero/studio-headphones.png",
    imageAlt:
      "Brushed titanium and matte graphite flagship over-ear wireless headphones",
  },
  {
    id: "pro-workstation",
    eyebrow: "Official Flagship",
    headlineTop: "Built for work,",
    headlineBottom: "crafted light.",
    subtitle:
      "Sealed-box laptops and creator tools backed by verified Bangladesh warranty.",
    ctaText: "Explore laptops",
    ctaLink: ROUTES.CATEGORY_DETAIL("laptops-macbooks"),
    productCaption:
      "Ultra-Thin Aluminum Pro Laptop & Precision Wireless Mouse",
    price: "৳118,500",
    productLink: ROUTES.CATEGORY_DETAIL("laptops-macbooks"),
    imageSrc: "/images/hero/studio-laptop.png",
    imageAlt: "Space-gray aluminum pro laptop paired with a slim wireless mouse",
  },
  {
    id: "mobile-wearables",
    eyebrow: "New Arrivals",
    headlineTop: "Flagship tech,",
    headlineBottom: "sealed official.",
    subtitle:
      "Latest titanium smartphones and AMOLED watches ready for express delivery.",
    ctaText: "Shop mobile",
    ctaLink: ROUTES.CATEGORY_DETAIL("smartphones-tablets"),
    productCaption:
      "Titanium Pro Smartphone & Circular AMOLED Smartwatch",
    price: "৳84,900",
    productLink: ROUTES.CATEGORY_DETAIL("smartphones-tablets"),
    imageSrc: "/images/hero/studio-phone.png",
    imageAlt: "Titanium flagship smartphone paired with matte circular smartwatch",
  },
];

interface HeroBannerProps {
  autoSwipeDurationMs?: number;
}

export function HeroBanner({ autoSwipeDurationMs = 5000 }: HeroBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setActiveIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
    );
  }, []);

  useEffect(() => {
    if (isPaused || reducedMotion) return;
    const timer = setTimeout(nextSlide, autoSwipeDurationMs);
    return () => clearTimeout(timer);
  }, [activeIndex, isPaused, reducedMotion, autoSwipeDurationMs, nextSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchEndXRef.current = null;
    setIsPaused(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartXRef.current !== null && touchEndXRef.current !== null) {
      const delta = touchStartXRef.current - touchEndXRef.current;
      if (Math.abs(delta) > 40) {
        if (delta > 0) nextSlide();
        else prevSlide();
      }
    }
    touchStartXRef.current = null;
    touchEndXRef.current = null;
    setIsPaused(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
    }
  };

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <LazyMotion features={domAnimation}>
      <section
        aria-label="Featured Storefront Campaigns"
        className="w-full pt-4"
      >
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-8 gap-3 sm:gap-4 items-stretch">
            {/* ── Left 5/8 (62.5%): Option 1 Pearl-to-Champagne Gradient Banner (Borderless, Zero Indicators) ── */}
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Featured Storefront Highlights"
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setIsPaused(false);
                }
              }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="lg:col-span-5 relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#FDF4E3] dark:bg-[#171411] border-0 shadow-[0_14px_36px_-18px_rgba(68,42,8,0.14)] dark:shadow-[0_18px_40px_-16px_rgba(0,0,0,0.65)] p-4 sm:p-8 lg:h-[416px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              {/* Steady Brand Gradient Canvas (Light & Dark) — Never Shifts Between Slides */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 dark:hidden"
                style={{
                  backgroundImage:
                    "linear-gradient(132deg, #FFFDF9 0%, #FDF4E3 56%, #F7E3BE 100%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden dark:block"
                style={{
                  backgroundImage:
                    "linear-gradient(132deg, #211A12 0%, #171411 56%, #121215 100%)",
                }}
              />

              <div className="relative z-10 grid grid-cols-12 gap-x-3 gap-y-4 sm:gap-x-6 sm:gap-y-5 items-stretch h-full">
                {/* 1st: Top-Left Copy (col 1-7) */}
                <HeroContentBlock
                  slide={activeSlide}
                  reducedMotion={reducedMotion}
                />
                {/* 2nd: Right Floating Hardware + Price (col 8-12; spans both rows on md+) */}
                <HeroSlideShowcase
                  slide={activeSlide}
                  direction={direction}
                  reducedMotion={reducedMotion}
                />
                {/* 3rd: Trust Strip + CTA Pills (Full width on mobile; col 1-7 row 2 on md+) */}
                <HeroTrustAndActions />
              </div>
            </div>

            {/* ── Right 5 Cols: 2 Wider Full-Bleed Image-Overlay Campaign Cards ── */}
            <HeroSidePromoCards />
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
