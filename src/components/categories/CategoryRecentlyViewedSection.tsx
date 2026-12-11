"use client";

import React from "react";
import { History } from "lucide-react";
import { m } from "framer-motion";
import { ProductCard } from "@/components/common";
import { SectionHeader } from "@/components/shared";
import type { Product } from "@/types/ecommerce.types";
import { fadeInUp } from "./categoryConfig";

interface CategoryRecentlyViewedSectionProps {
  products: Product[];
}

export function CategoryRecentlyViewedSection({
  products,
}: CategoryRecentlyViewedSectionProps) {
  if (products.length === 0) return null;

  return (
    <m.section
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      aria-label="Recently Viewed Products"
      className="container px-3 sm:px-6"
    >
      <SectionHeader
        eyebrow="Browsing History"
        eyebrowIcon={<History className="h-3.5 w-3.5 shrink-0" />}
        title="Recently Viewed"
        subtitle="Pick up right where you left off in your shopping session."
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
        {products.slice(0, 6).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </m.section>
  );
}
