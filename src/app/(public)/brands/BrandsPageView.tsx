"use client";

import {
  BrandLogoDisplay,
  SupportAndHelpstrip,
  TrustGuaranteeCards,
} from "@/components/shared";
import { ROUTES } from "@/constants";
import { useGetBrandsQuery } from "@/services/api/brands/brandApi";
import { useGetProductsQuery } from "@/services/api/products/productApi";
import { LazyMotion, domAnimation, m, type Variants } from "framer-motion";
import { Loader2, Search, BadgeCheck, Check, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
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
    <div className="min-h-screen bg-background text-foreground pt-6 sm:pt-8 pb-20">
      <LazyMotion features={domAnimation}>
        <div className="space-y-12 sm:space-y-16 lg:space-y-20">
          {/* Page Header Bar (Title, Count Eyebrow & Search) */}
          <section className="container px-3 sm:px-6">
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

              {/* Search Bar */}
              <div className="relative w-full sm:w-72 shrink-0">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search brands..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="w-full pl-10 pr-10 py-2 rounded-full bg-card storefront-surface text-xs sm:text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-amber-500/40 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 flex items-center justify-center rounded-full bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* ── Brands Grid (First) ── */}
          <section className="container px-3 sm:px-6">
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
                {displayedBrands.map((brand) => {
                  const productCount =
                    brand.itemCount ?? brand._count?.products ?? 0;
                  const metaLine =
                    productCount >= 2
                      ? `${productCount} products`
                      : brand.tagline || "Official Store";

                  return (
                    <m.div key={brand.id} variants={cardVariants}>
                      <Link
                        href={ROUTES.BRAND_DETAIL(brand.slug)}
                        className="group relative flex flex-col justify-between gap-3 p-3 sm:p-4 h-[168px] sm:h-[184px] rounded-2xl sm:rounded-3xl bg-card text-card-foreground border-0 storefront-card hover:-translate-y-1 overflow-hidden select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500">
                        {/* Recessed Logo Stage (concentric corners, zero dead void) */}
                        <div className="flex-1 w-full rounded-xl sm:rounded-2xl bg-muted/40 dark:bg-zinc-800/50 flex items-center justify-center p-4 overflow-hidden">
                          <BrandLogoDisplay
                            name={brand.name}
                            slug={brand.slug}
                            image={brand.image}
                            className="h-9 sm:h-11 max-w-[112px] sm:max-w-[128px] object-contain"
                          />
                        </div>

                        {/* Bottom Info & Diagonal Arrow Circle (arrow-only hover) */}
                        <div className="w-full flex items-center justify-between gap-2 shrink-0 px-0.5 text-left">
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1">
                              <span className="text-sm font-extrabold text-foreground line-clamp-1 tracking-tight leading-snug">
                                {brand.name}
                              </span>
                              {brand.isFeaturedMarquee && (
                                <BadgeCheck
                                  aria-label="Featured partner"
                                  className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
                                />
                              )}
                            </div>
                            <span className="block text-[11px] sm:text-xs font-medium text-zinc-600 dark:text-zinc-400 line-clamp-1 leading-snug tabular-nums">
                              {metaLine}
                            </span>
                          </div>

                          <span
                            aria-hidden="true"
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary/80 dark:bg-zinc-800 text-foreground">
                            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.4] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </Link>
                    </m.div>
                  );
                })}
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

        {/* ── Featured Brand Showcases (Apple, Samsung, Xiaomi) ── */}
        {!searchQuery.trim() && (
          <m.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="container px-3 sm:px-6 space-y-12 sm:space-y-16">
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
            className="container px-3 sm:px-6">
            <TrustGuaranteeCards />
          </m.div>

          {/* ── Support Strip ── */}
          <m.section
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="container px-3 sm:px-6">
            <SupportAndHelpstrip />
          </m.section>
        </div>
      </LazyMotion>
    </div>
  );
}
