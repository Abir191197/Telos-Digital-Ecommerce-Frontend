"use client";

import React from "react";
import { TrendingUp } from "lucide-react";
import { m } from "framer-motion";
import { ProductCard } from "@/components/common";
import { SectionHeader } from "@/components/shared";
import { ROUTES } from "@/constants";
import type { Product } from "@/types/ecommerce.types";
import { fadeInUp } from "./categoryConfig";

interface CategoryPopularSectionProps {
  products: Product[];
}

export function CategoryPopularSection({
  products,
}: CategoryPopularSectionProps) {
  if (products.length === 0) return null;

  return (
    <m.section
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      aria-label="Most Popular in Categories"
      className="container px-3 sm:px-6 pt-6"
    >
      <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-amber-500/15 via-amber-500/5 to-card/90 p-4 sm:p-6">
        <SectionHeader
          eyebrow="Top Rated Pick"
          eyebrowIcon={<TrendingUp className="h-3.5 w-3.5 shrink-0" />}
          title="Highest Rated in Our Catalog"
          subtitle="Customer favorites verified with 100% genuine BD warranty"
          action={{
            href: ROUTES.PRODUCTS,
            label: "View All Products",
            mobileLabel: "View All",
          }}
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
          {products.slice(0, 5).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </m.section>
  );
}
