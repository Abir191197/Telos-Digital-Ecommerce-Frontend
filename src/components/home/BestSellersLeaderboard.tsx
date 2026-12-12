"use client";

import React from "react";
import Link from "next/link";
import { ProductImageDisplay, SectionHeader } from "@/components/shared";
import { ArrowUpRight, Star, Trophy } from "lucide-react";
import { ROUTES } from "@/constants";
import { LazyMotion, domAnimation, m, type Variants } from "framer-motion";
import { useGetProductsQuery } from "@/services/api/products/productApi";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/ecommerce.types";

const leaderboardContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const leaderboardCardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.21, 0.47, 0.32, 0.98],
    },
  },
};

interface BestSellersLeaderboardProps {
  /** Pre-fetched products from the Server Component (ISR). When provided,
   *  the section renders immediately with no skeleton on first visit. */
  initialProducts?: Product[];
}

export function BestSellersLeaderboard({
  initialProducts,
}: BestSellersLeaderboardProps) {
  const { data: serverProducts, isLoading: rtkLoading } = useGetProductsQuery({
    limit: 30,
  });

  // SSR data renders immediately; RTK Query takes over after client hydration.
  const allProducts = serverProducts?.data ?? initialProducts ?? [];
  const isLoading = rtkLoading && !initialProducts;

  // Top 4 best sellers ranked by review count * rating
  const topRanked = React.useMemo(() => {
    return [...allProducts]
      .sort(
        (a, b) =>
          (b.reviewCount || 0) * (b.rating || 0) -
          (a.reviewCount || 0) * (a.rating || 0)
      )
      .slice(0, 4);
  }, [allProducts]);

  if (topRanked.length === 0 && !isLoading) return null;

  return (
    <LazyMotion features={domAnimation}>
      <section aria-label="Best Sellers Leaderboard" className="w-full">
        <SectionHeader
          eyebrow="Customer Top Picks"
          eyebrowIcon={<Trophy className="h-3.5 w-3.5 shrink-0" />}
          title="Best Sellers Leaderboard"
          subtitle="Highest-rated verified hardware chosen by shoppers across Bangladesh"
          action={{
            href: ROUTES.PRODUCTS,
            label: "View All",
          }}
        />

        {/* 4-Column Vertically Compact Showcase (128px stage, uncropped studio framing) */}
        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={`bestseller-skeleton-${i}`}
                className="rounded-3xl bg-card p-4 storefront-surface flex flex-col gap-3"
              >
                <div className="h-28 sm:h-32 w-full rounded-2xl bg-muted/60" />
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="h-3 w-14 rounded bg-muted/50" />
                    <div className="h-3 w-12 rounded bg-muted/50" />
                  </div>
                  <div className="h-4 w-5/6 rounded bg-muted/70" />
                </div>
                <div className="mt-auto pt-1 flex items-center justify-between">
                  <div className="h-5 w-20 rounded bg-muted/70" />
                  <div className="h-8 w-16 rounded-full bg-muted/60" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <m.div
            variants={leaderboardContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {topRanked.map((product, idx) => {
              const rankNumber = String(idx + 1).padStart(2, "0");
              const isFirst = idx === 0;
              const productUrl = ROUTES.PRODUCT_DETAIL(product.slug);
              const hasDiscount =
                Boolean(product.originalPrice) &&
                (product.originalPrice ?? 0) > product.price;

              return (
                <m.article
                  key={product.id}
                  variants={leaderboardCardVariants}
                  className="group relative flex flex-col rounded-3xl border-0 bg-card p-4 storefront-card hover:-translate-y-1 select-none"
                >
                  {/* Vertically Compact Studio Product Stage */}
                  <Link
                    href={productUrl}
                    className="relative h-28 sm:h-32 w-full overflow-hidden rounded-2xl bg-muted/40 dark:bg-zinc-900/60 block"
                  >
                    <ProductImageDisplay
                      src={product.thumbnail}
                      images={product.images}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain p-2 mix-blend-multiply dark:mix-blend-normal transition-transform duration-500 ease-out group-hover:scale-105"
                      fallbackIconSize={24}
                    />

                    {/* Corner Rank Pill: Obsidian + Amber for #01, Quiet Neutral for #02–#04 */}
                    <span
                      className={cn(
                        "absolute top-2 left-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wider leading-none tabular-nums shadow-xs",
                        isFirst
                          ? "bg-[#18181b] text-amber-400 dark:bg-amber-500 dark:text-zinc-950"
                          : "bg-white/95 dark:bg-zinc-900/90 backdrop-blur-sm text-zinc-900 dark:text-zinc-100"
                      )}
                    >
                      <span>#{rankNumber}</span>
                      {isFirst && (
                        <span className="hidden sm:inline font-semibold tracking-normal">
                          Top Pick
                        </span>
                      )}
                    </span>
                  </Link>

                  {/* Tight Meta, Title & Action Stack */}
                  <div className="pt-3 flex flex-col flex-1 gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 truncate">
                        {product.brand || "Official"}
                      </span>

                      {product.rating > 0 && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground tabular-nums shrink-0">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400 shrink-0" />
                          <span>{Number(product.rating).toFixed(1)}</span>
                          <span className="text-zinc-500 dark:text-zinc-400 font-normal">
                            ({product.reviewCount})
                          </span>
                        </span>
                      )}
                    </div>

                    <Link
                      href={productUrl}
                      className="text-sm font-bold text-foreground leading-snug line-clamp-1 hover:text-foreground/80 transition-colors"
                    >
                      {product.name}
                    </Link>

                    {/* Footer: Inline Price & Compact Obsidian Action */}
                    <div className="mt-auto pt-1.5 flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-2 min-w-0 flex-wrap">
                        <span className="text-base font-extrabold tracking-tight text-foreground tabular-nums leading-none">
                          ৳{product.price.toLocaleString()}
                        </span>
                        {hasDiscount && product.originalPrice && (
                          <span className="text-xs text-zinc-500 dark:text-zinc-400 line-through tabular-nums leading-none">
                            ৳{product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>

                      <Link
                        href={productUrl}
                        aria-label={`View ${product.name}`}
                        className="inline-flex h-8 items-center gap-1 rounded-full bg-[#18181b] hover:bg-zinc-800 dark:bg-white dark:hover:bg-zinc-200 text-white dark:text-zinc-950 px-3 text-xs font-bold transition-colors shrink-0"
                      >
                        <span>View</span>
                        <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </m.article>
              );
            })}
          </m.div>
        )}
      </section>
    </LazyMotion>
  );
}
