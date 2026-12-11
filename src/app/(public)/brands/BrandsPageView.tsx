"use client";

import {
  BrandStoreCard,
  SupportAndHelpstrip,
  TrustGuaranteeCards,
} from "@/components/shared";
import { useGetBrandsQuery } from "@/services/api/brands/brandApi";
import { useGetProductsQuery } from "@/services/api/products/productApi";
import { LazyMotion, domAnimation, m, type Variants } from "framer-motion";
import { Loader2, Search, BadgeCheck, Check, X } from "lucide-react";
import React, { useMemo, useState } from "react";
import { BrandsPageSkeleton } from "./BrandsPageSkeleton";
import { BrandSpotlightSection } from "./BrandSpotlightSection";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      damping: 22,
      stiffness: 260,
    },
  },
};

export function BrandsPageView() {
  const { data: brandsResponse, isLoading } = useGetBrandsQuery({
    isActive: true,
    limit: 100,
  });
  const brands = brandsResponse?.data || [];

  const [searchQuery, setSearchQuery] = useState("");
  const INITIAL_BATCH = 18;
  const BATCH_INCREMENT = 12;
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const sentinelRef = React.useRef<HTMLDivElement>(null);

  const filteredBrands = useMemo(() => {
    // Sort featured marquee brands first, then alphabetically
    const list = [...brands].sort((a, b) => {
      if (a.isFeaturedMarquee && !b.isFeaturedMarquee) return -1;
      if (!a.isFeaturedMarquee && b.isFeaturedMarquee) return 1;
      return a.name.localeCompare(b.name);
    });

    if (!searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase().trim();
    return list.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.slug.toLowerCase().includes(q) ||
        (b.tagline && b.tagline.toLowerCase().includes(q)),
    );
  }, [brands, searchQuery]);

  // Reset pagination when searching
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setVisibleCount(INITIAL_BATCH);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setVisibleCount(INITIAL_BATCH);
  };

  const isInfiniteScrollEnabled = filteredBrands.length > INITIAL_BATCH;
  const displayedBrands = useMemo(() => {
    if (!isInfiniteScrollEnabled) return filteredBrands;
    return filteredBrands.slice(0, visibleCount);
  }, [filteredBrands, visibleCount, isInfiniteScrollEnabled]);

  const hasMore =
    isInfiniteScrollEnabled && visibleCount < filteredBrands.length;

  // Featured 3 Popular Brands (Apple, Samsung, Xiaomi)
  const appleBrand = useMemo(() => {
    return brands.find((b) => b.slug === "apple") || brands[0];
  }, [brands]);

  const samsungBrand = useMemo(() => {
    return brands.find((b) => b.slug === "samsung") || brands[1];
  }, [brands]);

  const xiaomiBrand = useMemo(() => {
    return brands.find((b) => b.slug === "xiaomi") || brands[2];
  }, [brands]);

  const { data: appleProductsRes } = useGetProductsQuery(
    appleBrand?.id ? { brandId: appleBrand.id, limit: 12 } : { limit: 12 },
    { skip: !appleBrand?.id }
  );

  const { data: samsungProductsRes } = useGetProductsQuery(
    samsungBrand?.id ? { brandId: samsungBrand.id, limit: 12 } : { limit: 12 },
    { skip: !samsungBrand?.id }
  );

  const { data: xiaomiProductsRes } = useGetProductsQuery(
    xiaomiBrand?.id ? { brandId: xiaomiBrand.id, limit: 12 } : { limit: 12 },
    { skip: !xiaomiBrand?.id }
  );

  const appleProducts = useMemo(() => appleProductsRes?.data || [], [appleProductsRes]);
  const samsungProducts = useMemo(() => samsungProductsRes?.data || [], [samsungProductsRes]);
  const xiaomiProducts = useMemo(() => xiaomiProductsRes?.data || [], [xiaomiProductsRes]);

  // IntersectionObserver for infinite scroll sentinel
  React.useEffect(() => {
    if (!hasMore) return;

    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoadingMore) {
          setIsLoadingMore(true);
          setTimeout(() => {
            setVisibleCount((prev) =>
              Math.min(prev + BATCH_INCREMENT, filteredBrands.length),
            );
            setIsLoadingMore(false);
          }, 350);
        }
      },
      { rootMargin: "250px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, isLoadingMore, filteredBrands.length]);

  if (isLoading) {
    return <BrandsPageSkeleton />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-6 sm:pt-8 pb-16">
      <LazyMotion features={domAnimation}>
        <div className="space-y-10 sm:space-y-14">
          {/* Page Header + Brands Grid (Grouped tightly at 24px / 3×8pt) */}
          <div className="space-y-6">
            <section className="container">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-border/50">
                <div className="min-w-0 flex-1">
                  <span className="mb-1 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider leading-none text-amber-700 dark:text-amber-400 tabular-nums">
                    <BadgeCheck className="h-3.5 w-3.5 shrink-0" />
                    <span>{brands.length} Authorized Partners</span>
                  </span>
                  <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight text-foreground leading-tight">
                    Official Brands
                  </h1>
                  <p className="mt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-snug line-clamp-2">
                    Authorized partners with genuine Bangladesh warranty &amp; certified dealer support.
                  </p>
                </div>

                {/* Crisp Hairline Search Input */}
                <div className="relative w-full sm:w-64 shrink-0">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 dark:text-zinc-400 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search brands..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="h-9 w-full pl-9 pr-9 rounded-full border border-border/80 bg-card/90 hover:border-border text-xs sm:text-sm text-foreground placeholder:text-zinc-500 dark:placeholder:text-zinc-400 focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={handleClearSearch}
                      aria-label="Clear brand search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 h-5 w-5 flex items-center justify-center rounded-full bg-muted/70 hover:bg-muted text-zinc-600 dark:text-zinc-400 hover:text-foreground transition-colors cursor-pointer">
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* ── Brands Grid (First) ── */}
            <section className="container">
            {filteredBrands.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted/40 mb-4">
                  <Search className="h-7 w-7 text-muted-foreground/60" />
                </div>
                <h3 className="text-base font-bold text-foreground mb-1">
                  No brands found
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {searchQuery
                    ? `No brands match "${searchQuery}"`
                    : "No brands available"}
                </p>
                {searchQuery && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 px-4 py-1.5 text-sm font-medium transition-colors cursor-pointer">
                    Clear search
                  </button>
                )}
              </div>
            ) : (
              <>
                <m.div
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.03 },
                  },
                }}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {displayedBrands.map((brand) => (
                  <m.div key={brand.id} variants={cardVariants}>
                    <BrandStoreCard brand={brand} />
                  </m.div>
                ))}
              </m.div>

              {/* Infinite Scroll Sentinel & Loader */}
              {isInfiniteScrollEnabled && (
                <div
                  ref={sentinelRef}
                  className="mt-8 flex flex-col items-center justify-center text-center">
                  {hasMore ? (
                    <div className="flex items-center gap-2 py-2.5 px-5 rounded-full bg-card storefront-surface text-xs font-medium text-muted-foreground">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-amber-500" />
                      <span>Loading more brands...</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 py-4 text-xs font-medium text-muted-foreground/70">
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>
                        All {filteredBrands.length} brands displayed
                      </span>
                    </div>
                  )}
                </div>
              )}
              </>
            )}
          </section>
          </div>

        {/* ── Featured Brand Showcases (Apple, Samsung, Xiaomi) ── */}
        {!searchQuery.trim() &&
          ((appleBrand && appleProducts.length > 0) ||
            (samsungBrand && samsungProducts.length > 0) ||
            (xiaomiBrand && xiaomiProducts.length > 0)) && (
          <m.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="container space-y-10 sm:space-y-14">
            {appleBrand && appleProducts.length > 0 && (
              <BrandSpotlightSection brand={appleBrand} products={appleProducts} />
            )}
            {samsungBrand && samsungProducts.length > 0 && (
              <BrandSpotlightSection brand={samsungBrand} products={samsungProducts} />
            )}
            {xiaomiBrand && xiaomiProducts.length > 0 && (
              <BrandSpotlightSection brand={xiaomiBrand} products={xiaomiProducts} />
            )}
          </m.div>
        )}

          {/* ── Trust & Guarantee Cards ── */}
          <m.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="container">
            <TrustGuaranteeCards />
          </m.div>

          {/* ── Support Strip ── */}
          <m.section
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="container">
            <SupportAndHelpstrip />
          </m.section>
        </div>
      </LazyMotion>
    </div>
  );
}
