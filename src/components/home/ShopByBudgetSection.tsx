"use client";

import React from "react";
import { ProductCard } from "@/components/common";
import { SectionHeader } from "@/components/shared";
import { ROUTES } from "@/constants";
import { Wallet } from "lucide-react";
import { LazyMotion, domAnimation, m, type Variants } from "framer-motion";
import { useGetProductsQuery } from "@/services/api/products/productApi";
import type { Product } from "@/types/ecommerce.types";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants: Variants = {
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

interface ShopByBudgetSectionProps {
  /** Pre-fetched products from the Server Component (ISR). When provided,
   *  the section renders immediately with no skeleton on first visit. */
  initialProducts?: Product[];
}

export function ShopByBudgetSection({ initialProducts }: ShopByBudgetSectionProps) {
  const { data: serverProducts, isLoading: rtkLoading } = useGetProductsQuery({ limit: 30 });

  // SSR data renders immediately; RTK Query takes over after client hydration.
  const allProducts = serverProducts?.data ?? initialProducts ?? [];
  const isLoading = rtkLoading && !initialProducts;

  const budgetProducts = React.useMemo(() => {
    return allProducts.slice(0, 10);
  }, [allProducts]);

  if (budgetProducts.length === 0 && !isLoading) return null;

  return (
    <LazyMotion features={domAnimation}>
      <section aria-label="Shop By Budget" className="w-full">
        <m.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <SectionHeader
            eyebrow="Best Value Deals"
            eyebrowIcon={<Wallet className="h-3.5 w-3.5 shrink-0" />}
            eyebrowClassName="text-emerald-700 dark:text-emerald-400"
            title="Shop By Budget"
            subtitle="Discover verified tech, audio, and gadgets tailored to your budget"
            action={{
              href: ROUTES.PRODUCTS,
              label: "View All",
            }}
          />
        </m.div>

        {/* Products Grid: 2-col on mobile, 3 on md, 5-col on xl desktop */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4 animate-pulse">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={`budget-skeleton-${i}`}
                className="rounded-3xl border border-border/50 bg-card p-2.5 flex flex-col h-[340px] justify-between"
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
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
            {budgetProducts.map((product) => (
              <div key={product.id} className="transition-all duration-300">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </section>
    </LazyMotion>
  );
}

