"use client";

import React, { useMemo } from "react";
import { ProductCard } from "@/components/common";
import { SectionHeader } from "@/components/shared";
import { ROUTES } from "@/constants";
import { Star } from "lucide-react";
import { useGetProductsQuery } from "@/services/api/products/productApi";
import type { Product } from "@/types/ecommerce.types";

interface FeaturedProductsTabsProps {
  /** Pre-fetched products from the Server Component (ISR). When provided,
   *  the section renders immediately with no skeleton on first visit. */
  initialProducts?: Product[];
}

export function FeaturedProductsTabs({ initialProducts }: FeaturedProductsTabsProps) {
  const { data: serverProducts, isLoading: rtkLoading } = useGetProductsQuery({ limit: 30 });

  // SSR data renders immediately; RTK Query takes over after client hydration.
  const allProducts = serverProducts?.data ?? initialProducts ?? [];
  const isLoading = rtkLoading && !initialProducts;

  const featuredProducts = useMemo(() => {
    return [...allProducts]
      .sort((a, b) => (a.isFeatured === b.isFeatured ? 0 : a.isFeatured ? -1 : 1))
      .slice(0, 10);
  }, [allProducts]);

  return (
    <section aria-label="Curated Products" className="w-full">
      <SectionHeader
        eyebrow="Hand-Picked Selection"
        eyebrowIcon={<Star className="h-3.5 w-3.5 shrink-0 fill-current" />}
        title="Curated Products For You"
        subtitle="Hand-picked selections guaranteed authentic with official Bangladesh warranty"
        action={{
          href: ROUTES.PRODUCTS,
          label: "View All",
        }}
      />

      {/* Product Grid: 2 cols on mobile, 3 on sm, 5 on xl desktop */}
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4 animate-pulse">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={`featured-skeleton-${i}`}
              className="rounded-3xl border border-border/50 bg-card p-3 flex flex-col h-[340px] justify-between"
            >
              <div className="aspect-square w-full rounded-2xl bg-muted/60" />
              <div className="p-2 space-y-2">
                <div className="h-3 bg-muted/60 rounded w-1/3" />
                <div className="h-4 bg-muted/70 rounded w-4/5" />
                <div className="h-3 bg-muted/50 rounded w-1/2" />
              </div>
              <div className="h-8 bg-muted/60 rounded-full w-full" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
          {featuredProducts.map((product) => (
            <div key={product.id} className="transition-all duration-300">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
