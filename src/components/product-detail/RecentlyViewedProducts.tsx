"use client";

import React from "react";
import { m, type Variants } from "framer-motion";
import { ProductCard } from "@/components/common";
import type { Product } from "@/types/ecommerce.types";

interface RecentlyViewedProductsProps {
  recentlyViewed: Product[];
  sectionFadeUp: Variants;
}

export function RecentlyViewedProducts({
  recentlyViewed,
  sectionFadeUp,
}: RecentlyViewedProductsProps) {
  if (recentlyViewed.length === 0) return null;

  return (
    <m.section
      aria-label="Recently Viewed Products"
      variants={sectionFadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="mt-14 pt-10 border-t border-border/70 space-y-6"
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Your Browsing History
          </span>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Recently Viewed ({recentlyViewed.length})
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-4">
        {recentlyViewed.slice(0, 6).map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </m.section>
  );
}
