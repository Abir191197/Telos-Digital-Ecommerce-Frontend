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
      className="mt-14 pt-10 border-t border-border/70 space-y-6"
    >
      <SectionHeader
        eyebrow="More In This Category"
        title="Customers Also Viewed"
        action={{
          href: ROUTES.CATEGORY_DETAIL(categorySlug),
          label: "View All",
        }}
        className="mb-0"
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
        {relatedProducts.slice(0, 5).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </m.section>
  );
}
