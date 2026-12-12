"use client";

import React from "react";
import { m, type Variants } from "framer-motion";
import { ROUTES } from "@/constants";
import { ProductCard } from "@/components/common";
import { SectionHeader } from "@/components/shared";
import type { Product } from "@/types/ecommerce.types";

interface RelatedProductsProps {
  categorySlug: string;
  relatedProducts: Product[];
  sectionFadeUp: Variants;
}

export function RelatedProductsSkeleton() {
  return (
    <section className="mt-14 pt-10 border-t border-border/60 animate-pulse">
      <div className="flex items-end justify-between pb-4 mb-5 border-b border-border/40">
        <div className="space-y-1.5">
          <div className="h-3 w-32 rounded bg-amber-500/20" />
          <div className="h-6 w-52 rounded-lg bg-muted/80" />
        </div>
        <div className="h-4 w-16 rounded bg-muted/50" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl bg-card p-3 space-y-3 storefront-surface"
          >
            <div className="aspect-square w-full rounded-xl bg-muted/50" />
            <div className="space-y-2">
              <div className="h-3.5 w-4/5 rounded bg-muted/80" />
              <div className="h-3 w-1/2 rounded bg-muted/50" />
              <div className="h-4 w-20 rounded bg-muted/80 pt-1" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function RelatedProducts({
  categorySlug,
  relatedProducts,
  sectionFadeUp,
}: RelatedProductsProps) {
  if (relatedProducts.length === 0) return null;

  return (
    <m.section
      variants={sectionFadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="mt-14 pt-10 border-t border-border/60"
    >
      <SectionHeader
        eyebrow="More In This Category"
        title="Customers Also Viewed"
        action={{
          href: ROUTES.CATEGORY_DETAIL(categorySlug),
          label: "View All",
        }}
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
        {relatedProducts.slice(0, 5).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </m.section>
  );
}
