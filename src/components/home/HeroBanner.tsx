"use client";

import React, { useState, useCallback, useEffect } from "react";
import { ROUTES } from "@/constants";
import { Flame, Zap, Sparkles } from "lucide-react";
import { HeroSlideShowcase, type HeroSlide } from "./HeroSlideShowcase";
import { HeroContentBlock } from "./HeroContentBlock";
import { HeroSidePromoCards } from "./HeroSidePromoCards";

export type { HeroSlide };

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    badge: "Bangladesh's Marketplace",
    badgeIcon: Flame,
    title: "Online Shopping in Bangladesh,",
    highlight: "All in One Place",
    subtitle: "Buy everything — pay Cash on Delivery across 64 districts with verified BD warranty.",
    ctaText: "Shop now",
    ctaLink: ROUTES.PRODUCTS,
    secondaryCtaText: "Browse categories",
    secondaryCtaLink: ROUTES.CATEGORIES,
    accentColor: "from-amber-500 to-amber-400",
    tag: "Verified Sellers",
    imageSrc: "/images/hero/headset-mouse.png",
    imageAlt: "Pro Esports Gaming Headset & Audio Gear",
    shopName: "Supershop BD",
    price: "৳1,890",
  },
  {
    id: "slide-2",
    badge: "Official Tech Flagship",
    badgeIcon: Zap,
    title: "Flagship Phones, Laptops &",
    highlight: "Smart Computing",
    subtitle: "Genuine Apple, Samsung, Google & Sony devices with official Bangladesh authorized support.",
    ctaText: "Shop now",
    ctaLink: ROUTES.CATEGORY_DETAIL("smartphones-tablets"),
    secondaryCtaText: "Browse categories",
    secondaryCtaLink: ROUTES.CATEGORIES,
    accentColor: "from-amber-500 to-amber-400",
    tag: "Up to 35% OFF",
    imageSrc: "/images/hero/electronics.png",
    imageAlt: "Premium Laptop, Smartphone and Wireless Headphones",
    shopName: "Official Hub BD",
    price: "৳34,999",
  },
  {
    id: "slide-3",
    badge: "Next-Gen Wearables",
    badgeIcon: Sparkles,
    title: "Smart AMOLED Watches &",
    highlight: "TWS Audio Earbuds",
    subtitle: "All-day health tracking, active noise cancellation, and seamless Bluetooth 5.4 connectivity.",
    ctaText: "Shop now",
    ctaLink: ROUTES.CATEGORY_DETAIL("smartwatches-wearables"),
    secondaryCtaText: "Browse categories",
    secondaryCtaLink: ROUTES.CATEGORIES,
    accentColor: "from-amber-500 to-amber-400",
    tag: "Free Shipping",
    imageSrc: "/images/hero/smartwatch.png",
    imageAlt: "Smartwatch with AMOLED display and wireless earbuds",
    shopName: "Gadget World BD",
    price: "৳3,450",
  },
];

interface HeroBannerProps {
  autoSwipeDurationMs?: number;
}

export function HeroBanner({ autoSwipeDurationMs = 3800 }: HeroBannerProps) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, autoSwipeDurationMs);
    return () => clearInterval(interval);
  }, [nextSlide, isPaused, autoSwipeDurationMs]);

  const activeSlide = HERO_SLIDES[currentSlideIndex];

  return (
    <div className="w-full pt-4">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-4 items-stretch justify-center">
          {/* Main Featured Hero Card */}
          <div
            className="flex-1 min-w-0 relative flex flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl bg-card dark:bg-[#141417] text-zinc-900 dark:text-white p-5 sm:p-8 lg:p-10 storefront-surface border-0 transition-all"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-8 items-center flex-1">
                {/* Left Content Column */}
                <HeroContentBlock />

                {/* Right Showcase: Floating Glass Product Stage */}
                <HeroSlideShowcase
                  activeSlide={activeSlide}
                  slides={HERO_SLIDES}
                  currentSlideIndex={currentSlideIndex}
                  onSelectSlide={(index) => setCurrentSlideIndex(index)}
                />
              </div>
            </div>

            {/* Right Side 2 Action & Guarantee Cards */}
            <HeroSidePromoCards />
          </div>
        </div>
      </div>
  );
}
