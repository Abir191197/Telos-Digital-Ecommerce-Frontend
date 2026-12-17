"use client";

import { FlashDealCard } from "@/components/deals/FlashDealCard";
import { FlashCountdownTimer, SectionActionLink } from "@/components/shared";
import { ROUTES } from "@/constants";
import { useGetProductsQuery } from "@/services/api/products/productApi";
import type { Product } from "@/types/ecommerce.types";
import { LazyMotion, domAnimation, m, type Variants } from "framer-motion";
import { Flame } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 1, 0.5, 1],
    },
  },
};

interface FlashDealsSectionProps {
  /** Pre-fetched products from the Server Component (ISR). When provided,
   *  the section renders immediately with no skeleton on first visit.
   *  RTK Query still runs in the background for stale-while-revalidate. */
  initialProducts?: Product[];
}

export function FlashDealsSection({ initialProducts }: FlashDealsSectionProps) {
  const [timeLeft, setTimeLeft] = useState({
    hours: 8,
    minutes: 42,
    seconds: 1,
  });

  const { data: serverProducts, isLoading: rtkLoading } = useGetProductsQuery({ limit: 30 });

  // Use SSR-provided data immediately; RTK Query data takes over after hydration.
  // When initialProducts is present, suppress the loading skeleton entirely.
  const allProducts = serverProducts?.data ?? initialProducts ?? [];
  const isLoading = rtkLoading && !initialProducts;

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        }
        if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        }
        if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 8, minutes: 42, seconds: 1 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Strictly displays the products enabled by the admin in /dashboard/flashdeal with:
  // 1. "Include in Flash Deals" (isFlashDeal: true)
  // 2. "Feature on Homepage" (isFeatured: true)
  // Strictly up to 12 products
  const flashProducts = useMemo(() => {
    const adminSelected = allProducts.filter((p) =>
      Boolean(p.isFlashDeal && p.isFeatured),
    );
    if (adminSelected.length > 0) {
      return adminSelected.slice(0, 12);
    }
    // Initial fallback if admin has not yet flagged featured items:
    return allProducts.filter((p) => Boolean(p.isFlashDeal)).slice(0, 12);
  }, [allProducts]);

  if (isLoading) {
    return (
      <section aria-label="Flash Deals" className="w-full animate-pulse">
        <div className="mb-5 sm:mb-6 space-y-2.5 sm:space-y-0">
          <div className="flex items-end justify-between gap-3 sm:gap-4">
            <div className="space-y-1.5 min-w-0 flex-1">
              <div className="h-3 w-32 bg-amber-500/20 rounded" />
              <div className="flex items-center gap-3">
                <div className="h-6 sm:h-7 w-28 sm:w-36 bg-muted/70 rounded-lg" />
                <div className="hidden sm:block h-7 w-36 bg-muted/50 rounded-full" />
              </div>
              <div className="hidden sm:block h-3.5 w-64 bg-muted/40 rounded" />
            </div>
            <div className="h-8 sm:h-9 w-24 bg-muted/60 rounded-full shrink-0" />
          </div>
          <div className="sm:hidden h-7 w-40 bg-muted/50 rounded-full" />
        </div>
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={`flash-skeleton-${i}`}
              className="w-[calc(50vw-28px)] min-w-[155px] max-w-[190px] sm:w-[235px] sm:max-w-none md:w-[250px] shrink-0 h-[260px] sm:h-[340px] rounded-2xl sm:rounded-3xl bg-card storefront-surface p-2 sm:p-3 flex flex-col justify-between">
              <div className="aspect-square w-full rounded-xl sm:rounded-2xl bg-muted/60" />
              <div className="space-y-1.5 sm:space-y-2 mt-2">
                <div className="h-3 sm:h-3.5 w-3/4 bg-muted/70 rounded" />
                <div className="h-2.5 sm:h-3 w-1/2 bg-muted/50 rounded" />
              </div>
              <div className="h-7 sm:h-8 w-full bg-muted/60 rounded-full" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (flashProducts.length === 0) return null;

  return (
    <LazyMotion features={domAnimation}>
      <section aria-label="Flash Deals" className="w-full">
        <m.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* Header aligned to unified SectionHeader pattern (clean 2-row stack on mobile, inline timer on sm+) */}
          <div className="mb-5 sm:mb-6 space-y-2.5 sm:space-y-0">
            <div className="flex items-end justify-between gap-3 sm:gap-4">
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider leading-none text-amber-700 dark:text-amber-400">
                    <Flame className="h-3.5 w-3.5 shrink-0 fill-amber-700 text-amber-700 dark:fill-amber-400 dark:text-amber-400" />
                    <span>Limited-Time Offers</span>
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-foreground leading-tight">
                    Flash Deals
                  </h2>
                  <div className="hidden sm:block">
                    <FlashCountdownTimer
                      hours={timeLeft.hours}
                      minutes={timeLeft.minutes}
                      seconds={timeLeft.seconds}
                    />
                  </div>
                </div>

                <p className="hidden sm:block mt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-snug line-clamp-2 max-w-2xl">
                  Up to 35% discount with direct BD express courier
                </p>
              </div>

              <SectionActionLink href={ROUTES.FLASH_DEALS} label="View All" />
            </div>

            {/* Flush-left Countdown Ticker on Mobile (< sm) */}
            <div className="sm:hidden">
              <FlashCountdownTimer
                hours={timeLeft.hours}
                minutes={timeLeft.minutes}
                seconds={timeLeft.seconds}
              />
            </div>
          </div>

          {/* Smooth Slow Marquee Track with Hover-Pause */}
          <div className="relative overflow-hidden py-7 -my-7">
            <div
              className="flex gap-4 select-none animate-marquee"
              style={{
                animationDuration: `${Math.max(35, flashProducts.length * 8)}s`,
              }}>
              {[...flashProducts, ...flashProducts].map((product, idx) => (
                <div
                  key={`${product.id}-${idx}`}
                  className="flex w-[calc(50vw-28px)] min-w-[155px] max-w-[190px] sm:w-[235px] sm:max-w-none md:w-[250px] shrink-0">
                  <FlashDealCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </m.div>
      </section>
    </LazyMotion>
  );
}
