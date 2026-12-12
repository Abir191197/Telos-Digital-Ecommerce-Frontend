"use client";

import React from "react";
import Link from "next/link";
import { BrandLogoDisplay, SectionHeader } from "@/components/shared";
import { ROUTES } from "@/constants";
import { Award, BadgeCheck, ArrowUpRight, ArrowRight, Store } from "lucide-react";
import { BrandCompactProductCard } from "./BrandCompactProductCard";
import type { Brand, Product } from "@/types/ecommerce.types";

interface BrandSpotlightSectionProps {
  brand: Brand;
  products: Product[];
}

export function BrandSpotlightSection({
  brand,
  products,
}: BrandSpotlightSectionProps) {
  if (!products.length) return null;

  const productCount =
    brand.itemCount ?? brand._count?.products ?? products.length;
  const visibleProducts = products.slice(0, 9);
  const showExploreCard = visibleProducts.length < 9;

  return (
    <section aria-label={`Featured brand: ${brand.name}`}>
      {/* Header */}
      <SectionHeader
        eyebrow="Official Partner"
        eyebrowIcon={<Award className="h-3.5 w-3.5 shrink-0" />}
        title={`Featured Brand: ${brand.name}`}
        subtitle="Explore official flagship hardware with genuine Bangladesh warranty."
        action={{
          href: ROUTES.BRAND_DETAIL(brand.slug),
          label: `View All ${brand.name}`,
          mobileLabel: "View All",
        }}
        className="pb-4 border-b border-border/40"
      />

      {/* Minimal Borderless Brand Anchor (1 Col) + 3 Product Columns (9 compact cards) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-3.5 sm:gap-5 items-stretch">
        {/* Borderless Minimal Brand Card: ultra-compact single row on mobile (< lg), clean gallery anchor on desktop (lg+) */}
        <Link
          href={ROUTES.BRAND_DETAIL(brand.slug)}
          className="lg:col-span-1 group flex flex-row lg:flex-col items-center lg:items-stretch justify-between gap-3.5 lg:gap-4 p-3.5 lg:p-4 rounded-2xl lg:rounded-3xl bg-card text-card-foreground border-0 storefront-card hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
        >
          {/* Recessed Borderless Logo Stage (concentric corners) */}
          <div className="h-14 w-16 sm:h-16 sm:w-20 lg:h-auto lg:w-full lg:flex-1 lg:min-h-[160px] shrink-0 rounded-xl lg:rounded-2xl bg-muted/45 dark:bg-zinc-800/50 flex items-center justify-center p-3 lg:p-6 overflow-hidden">
            <BrandLogoDisplay
              name={brand.name}
              slug={brand.slug}
              image={brand.image}
              className="h-8 sm:h-9 lg:h-14 max-w-[48px] sm:max-w-[60px] lg:max-w-[144px] object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          {/* Identity + Action */}
          <div className="flex flex-1 lg:flex-initial items-center lg:items-stretch justify-between lg:flex-col gap-3 lg:gap-3.5 min-w-0 lg:px-1 lg:pb-0.5">
            <div className="min-w-0 space-y-0.5">
              <div className="flex items-center gap-1.5">
                <h3 className="text-base lg:text-lg font-extrabold tracking-tight text-foreground leading-tight truncate">
                  {brand.name}
                </h3>
                <BadgeCheck
                  aria-label="Official partner"
                  className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400"
                />
              </div>

              <p className="text-[11px] sm:text-xs font-medium text-zinc-600 dark:text-zinc-400 leading-snug truncate tabular-nums">
                {productCount}+ products · BD warranty
              </p>
            </div>

            <span className="shrink-0 inline-flex h-8 sm:h-9 lg:h-10 lg:w-full items-center justify-center gap-1.5 rounded-full bg-amber-500 group-hover:bg-amber-400 text-zinc-950 px-3.5 lg:px-4 text-xs font-bold whitespace-nowrap transition-colors">
              <span className="lg:hidden">Store</span>
              <span className="hidden lg:inline">Visit Store</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </Link>

        {/* Responsive Product Grid: renders real products + at most ONE "More <Brand>" card (never repeated) */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-4 content-start">
          {visibleProducts.map((product) => (
            <BrandCompactProductCard key={product.id} product={product} />
          ))}

          {showExploreCard && (
            <Link
              href={ROUTES.BRAND_DETAIL(brand.slug)}
              className="group flex items-center justify-between p-4 rounded-2xl bg-card border-0 storefront-card hover:-translate-y-1 min-h-[104px]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700 dark:text-amber-400 group-hover:bg-amber-500 group-hover:text-zinc-950 transition-colors">
                  <Store className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-foreground group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors truncate">
                    More {brand.name}
                  </div>
                  <div className="text-[11px] text-muted-foreground truncate">
                    Browse catalog &amp; deals
                  </div>
                </div>
              </div>
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted/60 group-hover:bg-amber-500 group-hover:text-zinc-950 text-muted-foreground transition-colors">
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
