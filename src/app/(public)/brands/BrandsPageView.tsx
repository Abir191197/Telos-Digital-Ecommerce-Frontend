"use client";

import {
  BrandStoreCard,
  SupportAndHelpstrip,
  TrustGuaranteeCards,
} from "@/components/shared";
import { useGetBrandsQuery } from "@/services/api/brands/brandApi";
import { useGetProductsQuery } from "@/services/api/products/productApi";
import type { Brand, Product } from "@/types/ecommerce.types";
import { LazyMotion, domAnimation, m, type Variants } from "framer-motion";
import { Search, BadgeCheck, ChevronDown, X } from "lucide-react";
import React, { useMemo, useState } from "react";
import {
  BrandsPageSkeleton,
  BrandSpotlightSkeleton,
} from "./BrandsPageSkeleton";
import { BrandSpotlightSection } from "./BrandSpotlightSection";

export interface BrandsPageViewProps {
  initialBrands?: Brand[];
  initialFeaturedProducts?: {
    apple: Product[];
    samsung: Product[];
    xiaomi: Product[];
  };
}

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

const INITIAL_BATCH = 18;

export function BrandsPageView({
  initialBrands,
  initialFeaturedProducts,
}: BrandsPageViewProps) {
  const hasInitialBrands = Boolean(initialBrands && initialBrands.length > 0);

  const { data: brandsResponse, isLoading: isBrandsQueryLoading } =
    useGetBrandsQuery(
      { isActive: true, limit: 100 },
      { skip: hasInitialBrands },
    );

  const brands = useMemo(
    () => (hasInitialBrands ? initialBrands! : brandsResponse?.data || []),
    [hasInitialBrands, initialBrands, brandsResponse],
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [showAllBrands, setShowAllBrands] = useState(false);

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

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setShowAllBrands(false);
  };

  const handleClearSearch = () => {
    setSearchQuery("");
    setShowAllBrands(false);
  };

  const hasOverflowBrands =
    !searchQuery.trim() && filteredBrands.length > INITIAL_BATCH;
  const displayedBrands = useMemo(() => {
    if (!hasOverflowBrands || showAllBrands) return filteredBrands;
    return filteredBrands.slice(0, INITIAL_BATCH);
  }, [filteredBrands, hasOverflowBrands, showAllBrands]);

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

  const hasInitialFeatured = hasInitialBrands && Boolean(initialFeaturedProducts);

  const { data: appleProductsRes, isLoading: isAppleLoading } =
    useGetProductsQuery(
      appleBrand?.id ? { brandId: appleBrand.id, limit: 12 } : { limit: 12 },
      { skip: hasInitialFeatured || !appleBrand?.id },
    );

  const { data: samsungProductsRes, isLoading: isSamsungLoading } =
    useGetProductsQuery(
      samsungBrand?.id ? { brandId: samsungBrand.id, limit: 12 } : { limit: 12 },
      { skip: hasInitialFeatured || !samsungBrand?.id },
    );

  const { data: xiaomiProductsRes, isLoading: isXiaomiLoading } =
    useGetProductsQuery(
      xiaomiBrand?.id ? { brandId: xiaomiBrand.id, limit: 12 } : { limit: 12 },
      { skip: hasInitialFeatured || !xiaomiBrand?.id },
    );

  const appleProducts = useMemo(
    () =>
      hasInitialFeatured
        ? initialFeaturedProducts!.apple
        : appleProductsRes?.data || [],
    [hasInitialFeatured, initialFeaturedProducts, appleProductsRes],
  );
  const samsungProducts = useMemo(
    () =>
      hasInitialFeatured
        ? initialFeaturedProducts!.samsung
        : samsungProductsRes?.data || [],
    [hasInitialFeatured, initialFeaturedProducts, samsungProductsRes],
  );
  const xiaomiProducts = useMemo(
    () =>
      hasInitialFeatured
        ? initialFeaturedProducts!.xiaomi
        : xiaomiProductsRes?.data || [],
    [hasInitialFeatured, initialFeaturedProducts, xiaomiProductsRes],
  );

  const isLoading = !hasInitialBrands && isBrandsQueryLoading;

  if (isLoading) {
    return <BrandsPageSkeleton />;
  }

  const showAppleSlot =
    Boolean(appleBrand) && (isAppleLoading || appleProducts.length > 0);
  const showSamsungSlot =
    Boolean(samsungBrand) && (isSamsungLoading || samsungProducts.length > 0);
  const showXiaomiSlot =
    Boolean(xiaomiBrand) && (isXiaomiLoading || xiaomiProducts.length > 0);
  const hasAnyFeaturedSection =
    !searchQuery.trim() && (showAppleSlot || showSamsungSlot || showXiaomiSlot);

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
                    initial={hasInitialBrands ? false : "hidden"}
                    animate="visible"
                    className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                    {displayedBrands.map((brand) => (
                      <m.div key={brand.id} variants={cardVariants}>
                        <BrandStoreCard brand={brand} />
                      </m.div>
                    ))}
                  </m.div>

                  {/* Explicit Expand Control — avoids auto-expanding layout shifts above Featured Brands */}
                  {hasOverflowBrands && (
                    <div className="mt-6 flex justify-center">
                      <button
                        type="button"
                        onClick={() => setShowAllBrands((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-card hover:bg-muted/60 px-5 py-2 text-xs font-semibold text-foreground transition-colors cursor-pointer">
                        <span>
                          {showAllBrands
                            ? "Show fewer brands"
                            : `Show all ${filteredBrands.length} brands`}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            showAllBrands ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>
          </div>

          {/* ── Featured Brand Showcases (Apple, Samsung, Xiaomi) ── */}
          {hasAnyFeaturedSection && (
            <m.div
              variants={fadeInUp}
              initial={hasInitialFeatured ? false : "hidden"}
              animate="visible"
              className="container space-y-10 sm:space-y-14">
              {showAppleSlot &&
                (isAppleLoading ? (
                  <BrandSpotlightSkeleton />
                ) : (
                  appleBrand && (
                    <BrandSpotlightSection
                      brand={appleBrand}
                      products={appleProducts}
                    />
                  )
                ))}
              {showSamsungSlot &&
                (isSamsungLoading ? (
                  <BrandSpotlightSkeleton />
                ) : (
                  samsungBrand && (
                    <BrandSpotlightSection
                      brand={samsungBrand}
                      products={samsungProducts}
                    />
                  )
                ))}
              {showXiaomiSlot &&
                (isXiaomiLoading ? (
                  <BrandSpotlightSkeleton />
                ) : (
                  xiaomiBrand && (
                    <BrandSpotlightSection
                      brand={xiaomiBrand}
                      products={xiaomiProducts}
                    />
                  )
                ))}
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
