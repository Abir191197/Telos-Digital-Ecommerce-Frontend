"use client";

import React from "react";
import { History } from "lucide-react";
import { m, type Variants } from "framer-motion";
import { ProductCard } from "@/components/common";
import { SectionHeader } from "@/components/shared";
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
      className="mt-14 pt-10 border-t border-border/60"
    >
      <SectionHeader
        eyebrow="Browsing History"
        eyebrowIcon={<History className="h-3.5 w-3.5 shrink-0" />}
        title="Recently Viewed"
        subtitle="Pick up right where you left off in your shopping session."
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
        {recentlyViewed.slice(0, 6).map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </m.section>
  );
}
