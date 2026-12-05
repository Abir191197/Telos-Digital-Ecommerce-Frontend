"use client";

import { ROUTES } from "@/constants";
import { useGetMarqueeBrandsQuery } from "@/services/api/brands/brandApi";
import { ArrowRight, BadgeCheck } from "lucide-react";
import Link from "next/link";
import React from "react";
import { BrandLogoDisplay } from "@/components/shared";

export function OfficialBrandsSection() {
  const { data: brands = [], isLoading } = useGetMarqueeBrandsQuery();

  if (isLoading) {
    return (
      <section aria-label="Official Brand Stores" className="w-full overflow-hidden animate-pulse">
        <div className="flex items-end justify-between mb-5">
          <div className="space-y-2">
            <div className="h-3 w-28 bg-muted/60 rounded" />
            <div className="h-6 w-48 bg-muted/70 rounded-lg" />
            <div className="h-3.5 w-60 bg-muted/50 rounded" />
          </div>
          <div className="h-8 w-24 bg-muted/60 rounded-full" />
        </div>
        <div className="flex gap-3 sm:gap-4 overflow-hidden pb-8 pt-2">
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
      <div className="flex items-end justify-between mb-5">
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wider uppercase text-amber-500">
              <BadgeCheck className="h-3.5 w-3.5" />
              Direct Partnerships
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
            Official Brand Stores
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Authorized Bangladesh warranty and certified dealer support
          </p>
        </div>

        <Link
          href={ROUTES.BRANDS}
          className="inline-flex items-center gap-1.5 rounded-full bg-secondary/80 hover:bg-secondary px-3.5 py-1.5 text-xs sm:text-sm font-medium text-foreground transition-colors shrink-0 group">
          <span>All Brands</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 text-amber-500" />
        </Link>
      </div>

      {/* Infinite Marquee Track - unconstrained vertical padding for liquid shadow */}
      <div className="relative w-full overflow-visible py-2 pb-8 pt-2">
        {/* Scrolling Strip */}
        <div className="animate-marquee gap-3 sm:gap-4 select-none pb-2">
          {marqueeItems.map((brand, idx) => {
            return (
              <Link
                key={`${brand.id}-${idx}`}
                href={ROUTES.BRAND_DETAIL(brand.slug)}
                className="group relative flex flex-col items-center justify-between w-[155px] sm:w-[180px] shrink-0 p-5 rounded-3xl bg-card text-card-foreground border border-border/70 hover:border-amber-500/40 shadow-2xs transition-colors duration-200 text-center select-none overflow-hidden"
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
