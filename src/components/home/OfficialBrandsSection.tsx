"use client";

import { ROUTES } from "@/constants";
import { useGetMarqueeBrandsQuery } from "@/services/api/brands/brandApi";
import { BadgeCheck } from "lucide-react";
import Link from "next/link";
import React from "react";
import { BrandLogoDisplay, SectionHeader } from "@/components/shared";
import type { Brand } from "@/types/ecommerce.types";

interface OfficialBrandsSectionProps {
  initialBrands?: Brand[];
}

export function OfficialBrandsSection({
  initialBrands,
}: OfficialBrandsSectionProps) {
  const hasInitialBrands = Boolean(initialBrands && initialBrands.length > 0);
  const { data: fetchedBrands = [], isLoading: queryLoading } =
    useGetMarqueeBrandsQuery(undefined, { skip: hasInitialBrands });

  const brands = hasInitialBrands ? initialBrands! : fetchedBrands;
  const isLoading = !hasInitialBrands && queryLoading;

  if (isLoading) {
    return (
      <section aria-label="Official Brand Stores" className="w-full overflow-hidden animate-pulse">
        <div className="flex items-end justify-between mb-6">
          <div className="space-y-2">
            <div className="h-3 w-28 bg-muted/60 rounded" />
            <div className="h-6 w-48 bg-muted/70 rounded-lg" />
            <div className="h-3.5 w-60 bg-muted/50 rounded" />
          </div>
          <div className="h-8 w-24 bg-muted/60 rounded-full" />
        </div>
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={`brand-skeleton-${i}`}
              className="flex-shrink-0 w-[140px] sm:w-[160px] h-[105px] sm:h-[115px] rounded-3xl bg-card border border-border/40 p-3.5 flex flex-col items-center justify-center gap-2 shadow-xs">
              <div className="h-8 w-20 rounded bg-muted/60" />
              <div className="h-3 w-16 rounded bg-muted/40" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (brands.length === 0) return null;

  // Duplicate array for infinite seamless marquee
  const marqueeItems = [...brands, ...brands];

  return (
    <section
      aria-label="Official Brand Stores"
      className="w-full overflow-hidden">
      {/* Header */}
      <SectionHeader
        eyebrow="Direct Partnerships"
        eyebrowIcon={<BadgeCheck className="h-3.5 w-3.5 shrink-0" />}
        title="Official Brand Stores"
        subtitle="Authorized Bangladesh warranty and certified dealer support"
        action={{
          href: ROUTES.BRANDS,
          label: "All Brands",
          mobileLabel: "View All",
        }}
      />

      {/* Infinite Marquee Track - zero net vertical padding bleed */}
      <div className="relative w-full overflow-hidden py-2 -my-2">
        {/* Scrolling Strip */}
        <div className="animate-marquee gap-4 select-none">
          {marqueeItems.map((brand, idx) => {
            return (
              <Link
                key={`${brand.id}-${idx}`}
                href={ROUTES.BRAND_DETAIL(brand.slug)}
                className="group relative flex flex-col items-center justify-between w-[155px] sm:w-[180px] shrink-0 p-4 rounded-3xl bg-card text-card-foreground storefront-card hover:-translate-y-1 text-center select-none overflow-hidden"
              >
                {/* Logo Capsule - Centered */}
                <div className="relative z-10 flex-1 w-full flex items-center justify-center text-foreground/80 group-hover:text-foreground transition-colors duration-200 py-1">
                  <BrandLogoDisplay
                    name={brand.name}
                    slug={brand.slug}
                    image={brand.image}
                    className="h-9 sm:h-10 max-w-[120px] object-contain"
                  />
                </div>

                {/* Brand Info */}
                <div className="relative z-10 flex flex-col items-center gap-0.5 mt-2 w-full">
                  <span className="text-sm font-bold text-foreground group-hover:text-foreground transition-colors truncate w-full tracking-tight">
                    {brand.name}
                  </span>
                  <span className="text-[11px] font-medium text-muted-foreground/80">
                    {brand.tagline}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
