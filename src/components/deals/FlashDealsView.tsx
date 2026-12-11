"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import {
  Flame,
  ArrowRight,
  Bell,
  CheckCircle2,
} from "lucide-react";
import { ROUTES } from "@/constants";
import { FlashCountdownTimer, SectionActionLink } from "@/components/shared";
import { FlashDealCard } from "./FlashDealCard";
import { FlashDealsSkeleton, FlashDealCardSkeleton } from "./FlashDealsSkeleton";
import { useGetProductsQuery } from "@/services/api/products/productApi";
import { LazyMotion, domAnimation, m, type Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.05,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 24,
      stiffness: 260,
    },
  },
};

const INITIAL_COUNT = 8;
const BATCH_SIZE = 6;

export function FlashDealsView() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 8,
    minutes: 42,
    seconds: 19,
  });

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
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const { data: serverProducts, isLoading } = useGetProductsQuery({ isFlashDeal: true, limit: 20 });
  const allProducts = serverProducts?.data || [];

  // Filter flash deal items or products with significant discount from real API
  const allFlashProducts = useMemo(() => {
    const deals = allProducts.filter(
      (p) => Boolean(p.isFlashDeal) || (p.discountPercentage && p.discountPercentage >= 10)
    );
    return deals.length > 0 ? deals : allProducts;
  }, [allProducts]);

  // Infinite scroll state: start with 8 products, append in batches of 6 with visible transition
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loadMoreTriggerRef = useRef<HTMLDivElement>(null);

  const displayedProducts = useMemo(() => {
    return allFlashProducts.slice(0, visibleCount);
  }, [allFlashProducts, visibleCount]);

  const hasMore = visibleCount < allFlashProducts.length;

  useEffect(() => {
    if (!hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first?.isIntersecting && !isLoadingMore) {
          setIsLoadingMore(true);
          setTimeout(() => {
            setVisibleCount((prev) => Math.min(prev + BATCH_SIZE, allFlashProducts.length));
            setIsLoadingMore(false);
          }, 500); // 500ms visible loading experience
        }
      },
      { rootMargin: "100px" } // Triggers visibly when user reaches near bottom
    );

    const currentRef = loadMoreTriggerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [hasMore, isLoadingMore, allFlashProducts.length]);

  if (isLoading) {
    return <FlashDealsSkeleton />;
  }

  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen bg-background text-foreground pb-16 selection:bg-amber-500 selection:text-zinc-950">
        {/* ── Compact Header Bar with Live Countdown ── */}
        <section className="container pt-6 sm:pt-8">
          <div className="flex items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-border/50">
            <div className="flex items-stretch gap-3 sm:gap-4 min-w-0 flex-1">
              <div className="flex w-12 sm:w-14 self-stretch shrink-0 items-center justify-center rounded-2xl border-0 bg-zinc-950 text-amber-400 dark:bg-amber-500/15">
                <Flame className="h-5 w-5 sm:h-6 sm:w-6 fill-amber-400" />
              </div>
              <div className="flex flex-col justify-between min-w-0 flex-1 py-0.5">
                <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider leading-none text-amber-700 dark:text-amber-400">
                  <span>{allFlashProducts.length} Live Offers</span>
                </span>
                <h1 className="mt-1 text-xl sm:text-3xl font-extrabold tracking-tight text-foreground leading-none">
                  Flash Deals
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-snug line-clamp-1 sm:line-clamp-2">
                  Limited-time price markdowns with official Bangladesh warranty.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <FlashCountdownTimer
                hours={timeLeft.hours}
                minutes={timeLeft.minutes}
                seconds={timeLeft.seconds}
                className="hidden sm:inline-flex"
              />
              <SectionActionLink
                href={ROUTES.PRODUCTS}
                label="Full Catalog"
                mobileLabel="Catalog"
              />
            </div>
          </div>
        </section>

        {/* ── Mobile Floating Countdown Pill (Above Bottom Nav) ── */}
        <div className="fixed bottom-18 left-0 right-0 z-50 flex justify-center pointer-events-none px-4 sm:hidden animate-in fade-in slide-in-from-bottom-3 duration-300">
          <FlashCountdownTimer
            hours={timeLeft.hours}
            minutes={timeLeft.minutes}
            seconds={timeLeft.seconds}
            className="pointer-events-auto bg-background/95 dark:bg-zinc-900/95 backdrop-blur-md shadow-lg"
          />
        </div>

        {/* ── Flash Deals Infinite Grid ── */}
        <section className="container pt-6" aria-label="Active Promotions">
          <h2 className="sr-only">Active Promotions ({allFlashProducts.length})</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
            {displayedProducts.map((product) => (
              <div key={product.id} className="animate-in fade-in-50 duration-300">
                <FlashDealCard product={product} />
              </div>
            ))}

            {/* Skeleton cards shown during infinite scroll fetching */}
            {isLoadingMore && (
              Array.from({ length: Math.min(BATCH_SIZE, allFlashProducts.length - displayedProducts.length || BATCH_SIZE) }).map((_, i) => (
                <FlashDealCardSkeleton key={`loading-more-skeleton-${i}`} />
              ))
            )}
          </div>

          {/* Infinite Scroll Trigger Sentinel & Completion Indicator */}
          <div
            ref={loadMoreTriggerRef}
            className={!hasMore && displayedProducts.length > 0 ? "pt-6 flex justify-center" : "h-px"}
          >
            {!hasMore && displayedProducts.length > 0 && (
              <div className="inline-flex items-center gap-2 text-xs text-muted-foreground font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>You&apos;ve viewed all active flash deals</span>
              </div>
            )}
          </div>
        </section>

        {/* ── High-Impact Bottom CTA ── */}
        <section className="container mt-10 sm:mt-14">
          <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8 sm:p-12 text-center text-white shadow-xs">
            <div className="max-w-2xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-amber-400 border border-white/10">
                <Bell className="h-3.5 w-3.5" />
                <span>Never Miss a Flash Drop</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
                Want Instant Alerts Before Flash Rounds Go Live?
              </h3>

              <p className="text-xs sm:text-base text-zinc-300 leading-relaxed max-w-xl mx-auto">
                Stock is strictly limited per round. Bookmark this page or chat with our Dhaka concierge to get early access to manufacturer markdowns.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href={ROUTES.PRODUCTS}
                  className="inline-flex items-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 px-7 py-3 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Explore 250+ Verified Catalog</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href={ROUTES.CONTACT}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 backdrop-blur-md px-6 py-3 text-xs sm:text-sm font-bold text-white transition-all"
                >
                  <span>Contact Care Team</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </LazyMotion>
  );
}
