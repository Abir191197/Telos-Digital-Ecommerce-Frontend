"use client";

import React, { use } from "react";
import Link from "next/link";
import { ROUTES } from "@/constants";
import { ChevronRight, Award, ShieldCheck, Package, BadgeCheck } from "lucide-react";
import { useGetBrandBySlugQuery, useGetBrandsQuery } from "@/services/api/brands/brandApi";
import { useGetProductsQuery } from "@/services/api/products/productApi";
import { ProductCard } from "@/components/common";
import {
  TrustGuaranteeCards,
  SupportAndHelpstrip,
  BrandLogoDisplay,
  BrandStoreCard,
  SectionHeader,
} from "@/components/shared";
import { LazyMotion, domAnimation, m, type Variants } from "framer-motion";
import { BrandDetailSkeleton } from "./BrandDetailSkeleton";
import type { Brand, Product } from "@/types/ecommerce.types";

interface Props {
  params: Promise<{ slug: string }>;
  initialBrand?: Brand | null;
  initialProducts?: Product[];
  initialOtherBrands?: Brand[];
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 24,
      stiffness: 280,
    },
  },
};

export function BrandDetailView({
  params,
  initialBrand,
  initialProducts,
  initialOtherBrands,
}: Props) {
  const { slug } = use(params);

  const hasInitialBrand = Boolean(initialBrand);
  const hasInitialProducts = hasInitialBrand && initialProducts !== undefined;
  const hasInitialOtherBrands =
    hasInitialBrand && initialOtherBrands !== undefined;

  const { data: fetchedBrand, isLoading: brandLoading } =
    useGetBrandBySlugQuery(slug, { skip: hasInitialBrand });

  const brand = hasInitialBrand ? initialBrand! : fetchedBrand;

  const { data: productsResponse, isLoading: prodsQueryLoading } =
    useGetProductsQuery(
      { brandId: brand?.id },
      { skip: hasInitialProducts || !brand?.id },
    );

  const { data: otherBrandsResponse } = useGetBrandsQuery(
    { isActive: true, limit: 12 },
    { skip: hasInitialOtherBrands },
  );

  const brandProducts = hasInitialProducts
    ? initialProducts!
    : productsResponse?.data || [];
  const prodsLoading = !hasInitialProducts && prodsQueryLoading;

  const otherBrands = hasInitialOtherBrands
    ? initialOtherBrands!
    : (otherBrandsResponse?.data || [])
        .filter((b) => b.slug !== slug)
        .slice(0, 6);

  if ((!hasInitialBrand && brandLoading) || !brand) {
    return <BrandDetailSkeleton />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground pb-16">
      {/* ── Breadcrumb Navigation ── */}
      <div className="border-b border-border/40 bg-muted/20 py-2.5 mb-6 sm:mb-8">
        <div className="container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400">
            <Link href={ROUTES.HOME} className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-border" />
            <Link href={ROUTES.BRANDS} className="hover:text-foreground transition-colors">
              Brands
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-border" />
            <span className="font-semibold text-foreground truncate">{brand.name}</span>
          </nav>
        </div>
      </div>

      <LazyMotion features={domAnimation}>
        <div className="space-y-10 sm:space-y-14">
          <div className="space-y-6">
          {/* ── Unified Compact Brand Header Bar (logo height locked to text stack) ── */}
          <section className="container">
            <div className="flex items-center justify-between gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-border/50">
              <div className="flex items-stretch gap-3 sm:gap-4 min-w-0 flex-1">
                {/* Brand Logo Capsule — stretches to exact text-stack height */}
                <div className="flex w-15 sm:w-[76px] self-stretch shrink-0 items-center justify-center rounded-2xl bg-card storefront-surface border-0 p-2.5 sm:p-3">
                  <BrandLogoDisplay
                    name={brand.name}
                    slug={brand.slug}
                    image={brand.image}
                    className="h-8 sm:h-10 max-w-full object-contain"
                  />
                </div>

                <div className="flex flex-col justify-between min-w-0 flex-1 py-0.5">
                  {/* Unified Borderless Eyebrow Meta (WCAG AA+) */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider leading-none">
                    <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400">
                      <Award className="h-3 w-3 shrink-0" />
                      <span>Official Store</span>
                    </span>
                    <span aria-hidden="true" className="text-border">•</span>
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                      <ShieldCheck className="h-3 w-3 shrink-0" />
                      <span>BD Warranty</span>
                    </span>
                  </div>

                  <h1 className="mt-1 text-xl sm:text-3xl font-extrabold tracking-tight text-foreground leading-none truncate">
                    {brand.name}
                  </h1>

                  <p className="mt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-snug line-clamp-2">
                    {brand.description ||
                      brand.tagline ||
                      "Authorized dealer products with genuine distributor packaging and warranty."}
                  </p>
                </div>
              </div>

              {/* Single Clean Count Pill (right-aligned on both mobile & desktop) */}
              <div className="inline-flex items-center gap-1.5 shrink-0 rounded-full bg-secondary/80 dark:bg-zinc-800/80 px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-bold text-foreground tabular-nums">
                <Package className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>
                  {brandProducts.length}{" "}
                  <span className="hidden sm:inline">
                    {brandProducts.length === 1 ? "Product" : "Products"}
                  </span>
                </span>
              </div>
            </div>
          </section>

          {/* ── Brand Products Grid ── */}
          <section className="container" aria-label={`${brand.name} Products`}>
            <h2 className="sr-only">{brand.name} Products</h2>

            {prodsLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 animate-pulse">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div
                    key={i}
                    className="flex flex-col rounded-2xl border border-border/60 bg-card overflow-hidden"
                  >
                    <div className="aspect-square w-full bg-muted/60" />
                    <div className="p-4 space-y-2.5">
                      <div className="h-3 w-16 rounded bg-muted/60" />
                      <div className="h-4 w-full rounded bg-muted/70" />
                      <div className="h-3 w-20 rounded bg-muted/50" />
                      <div className="pt-2 flex items-center justify-between">
                        <div className="h-5 w-20 rounded bg-amber-500/20" />
                        <div className="h-8 w-8 rounded-xl bg-muted/50" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : brandProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted/40 mb-4">
                  <Package className="h-7 w-7 text-muted-foreground/60" />
                </div>
                <h3 className="text-base font-bold text-foreground mb-1">
                  No products yet
                </h3>
                <p className="text-sm text-muted-foreground">
                  Products for this brand are coming soon.
                </p>
              </div>
            ) : (
              <m.div
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.05 },
                  },
                }}
                initial={hasInitialProducts ? false : "hidden"}
                animate="visible"
                className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4"
              >
                {brandProducts.map((product) => (
                  <m.div key={product.id} variants={cardVariants}>
                    <ProductCard product={product} />
                  </m.div>
                ))}
              </m.div>
            )}
          </section>
          </div>

          {/* ── Explore Other Brands (flat on canvas, unified cards) ── */}
          {otherBrands.length > 0 && (
            <section className="container" aria-label="Explore Other Brands">
              <SectionHeader
                eyebrow="Official Partners"
                eyebrowIcon={<BadgeCheck className="h-3.5 w-3.5 shrink-0" />}
                title="Explore Other Brands"
                subtitle="Discover more official brand stores with authorized warranty."
                action={{
                  href: ROUTES.BRANDS,
                  label: "View All Brands",
                  mobileLabel: "View All",
                }}
              />

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {otherBrands.map((otherBrand) => (
                  <BrandStoreCard key={otherBrand.id} brand={otherBrand} />
                ))}
              </div>
            </section>
          )}

          {/* ── 4 Trust & Guarantee Strip Cards (directly above Support CTA) ── */}
          <section className="container">
            <TrustGuaranteeCards />
          </section>

          {/* ── Support CTA Strip ── */}
          <section className="container">
            <SupportAndHelpstrip />
          </section>
        </div>
      </LazyMotion>
    </div>
  );
}
