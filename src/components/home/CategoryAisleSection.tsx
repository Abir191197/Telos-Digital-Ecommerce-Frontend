"use client";

import React from "react";
import { ProductCard } from "@/components/common";
import { SectionHeader } from "@/components/shared";
import { ROUTES } from "@/constants";
import { Layers } from "lucide-react";
import { LazyMotion, domAnimation, m, type Variants } from "framer-motion";
import { useGetCategoryTreeQuery } from "@/services/api/categories/categoryApi";
import { useGetProductsQuery } from "@/services/api/products/productApi";

const aisleGridVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const aisleItemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 24,
      stiffness: 280,
    },
  },
};

interface CategoryAisleSectionProps {
  categorySlug: string;
  badge?: string;
  badgeColor?: string;
  title?: string;
  subtitle?: string;
  limit?: number;
}

export function CategoryAisleSection({
  categorySlug,
  badge = "Featured Aisle",
  badgeColor = "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
  title,
  subtitle,
  limit = 5,
}: CategoryAisleSectionProps) {
  const { data: categories = [] } = useGetCategoryTreeQuery();
  const category = categories.find((c) => c.slug === categorySlug);

  const { data: productsResponse, isLoading } = useGetProductsQuery(
    { categoryId: category?.id, limit },
    { skip: !category?.id },
  );
  const aisleProducts = productsResponse?.data || [];

  if (!category && !isLoading) return null;
  if (category && !isLoading && aisleProducts.length === 0) return null;

  const displayTitle = title || category?.name || "";
  const displaySubtitle = subtitle || category?.description || "";

  return (
    <LazyMotion features={domAnimation}>
      <section aria-label={`${displayTitle} Aisle`} className="w-full">
        {/* Header with Eyebrow, Title, Subtitle, and View All Link */}
        <m.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionHeader
            eyebrow={badge}
            eyebrowIcon={<Layers className="h-3.5 w-3.5 shrink-0" />}
            eyebrowClassName={badgeColor}
            title={displayTitle}
            subtitle={displaySubtitle}
            action={
              category
                ? {
                    href: ROUTES.CATEGORY_DETAIL(category.slug),
                    label: "View All",
                  }
                : undefined
            }
          />
        </m.div>

        {/* Product Cards Grid: 2 cols on mobile, 3 on md, 5 cols on xl desktop */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4 animate-pulse">
            {Array.from({ length: limit }).map((_, i) => (
              <div
                key={`aisle-skeleton-${i}`}
                className="rounded-3xl border border-border/50 bg-card p-2.5 flex flex-col h-[340px] justify-between shadow-xs">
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
          <m.div
            variants={aisleGridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4"
          >
            {aisleProducts.map((product) => (
              <m.div key={product.id} variants={aisleItemVariants}>
                <ProductCard product={product} />
              </m.div>
            ))}
          </m.div>
        )}
      </section>
    </LazyMotion>
  );
}
