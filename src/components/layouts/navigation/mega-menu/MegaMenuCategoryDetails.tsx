import React from "react";
import Link from "next/link";
import { ProductImageDisplay } from "@/components/shared/ProductImageDisplay";
import { ArrowRight, PackageSearch, ShieldCheck } from "lucide-react";
import { ROUTES } from "@/constants";
import type { Category, Product } from "@/types/ecommerce.types";

interface MegaMenuCategoryDetailsProps {
  activeCategory: Category;
  activeCategoryProducts: Product[];
  isLoading?: boolean;
  onClose: () => void;
}

export function MegaMenuCategoryDetails({
  activeCategory,
  activeCategoryProducts,
  isLoading = false,
  onClose,
}: MegaMenuCategoryDetailsProps) {
  const displayProducts = activeCategoryProducts.slice(0, 6);

  return (
    <div className="md:col-span-6 p-5 flex flex-col bg-background/70 dark:bg-background/40">
      {/* Active Category Header */}
      <div className="flex items-start justify-between gap-4 pb-3.5 border-b border-border/70">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold tracking-tight text-foreground truncate">
              {activeCategory?.name}
            </h3>
            <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold text-muted-foreground tabular-nums shrink-0">
              {activeCategory?.itemCount} items
            </span>
          </div>
          {activeCategory?.description && (
            <p className="mt-1 text-xs text-muted-foreground line-clamp-1">
              {activeCategory.description}
            </p>
          )}
        </div>

        <Link
          href={ROUTES.CATEGORY_DETAIL(activeCategory?.slug || "")}
          onClick={onClose}
          className="group inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline shrink-0 pt-1"
        >
          <span>Explore All</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Category Products 2×3 Horizontal Grid */}
      <div className="mt-4 flex-1">
        <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-3">
          Featured in {activeCategory?.name}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 rounded-2xl bg-card p-3 storefront-surface animate-pulse"
              >
                <div className="h-16 w-16 shrink-0 rounded-xl bg-secondary" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 w-4/5 rounded bg-secondary" />
                  <div className="h-3 w-3/5 rounded bg-secondary" />
                  <div className="h-3.5 w-1/3 rounded bg-secondary" />
                </div>
              </div>
            ))}
          </div>
        ) : displayProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {displayProducts.map((prod) => {
              const hasDiscount =
                typeof prod.discountPercentage === "number" &&
                prod.discountPercentage > 0;
              const showOriginalPrice =
                typeof prod.originalPrice === "number" &&
                prod.originalPrice > prod.price;

              return (
                <Link
                  key={prod.id}
                  href={ROUTES.PRODUCT_DETAIL(prod.slug)}
                  onClick={onClose}
                  className="group flex items-center gap-3 rounded-2xl bg-card p-3 storefront-card transition-all duration-200"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-secondary/70">
                    <ProductImageDisplay
                      src={prod.thumbnail}
                      images={prod.images}
                      alt={prod.name}
                      fill
                      sizes="64px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      fallbackIconSize={20}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-semibold leading-snug text-foreground line-clamp-2 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                      {prod.name}
                    </h4>

                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <div className="flex items-baseline gap-1.5 min-w-0">
                        <span className="text-sm font-bold text-foreground tabular-nums">
                          ৳{prod.price.toLocaleString()}
                        </span>
                        {showOriginalPrice && (
                          <span className="text-[11px] text-muted-foreground line-through tabular-nums truncate">
                            ৳{prod.originalPrice!.toLocaleString()}
                          </span>
                        )}
                      </div>
                      {hasDiscount && (
                        <span className="shrink-0 inline-flex items-center rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold tracking-tight text-zinc-950 tabular-nums">
                          -{prod.discountPercentage}%
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl bg-card p-8 text-center storefront-surface">
            <PackageSearch className="h-7 w-7 text-muted-foreground/60 mb-2" />
            <p className="text-sm font-semibold text-foreground">
              No featured items in this department yet
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Browse the full catalog for latest arrivals and stock updates.
            </p>
          </div>
        )}
      </div>

      {/* Quiet Footer Trust Strip */}
      <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
          <span>Genuine sealed hardware with official BD warranty</span>
        </span>
        <span className="font-medium text-foreground/80 shrink-0">
          Direct BD Stock
        </span>
      </div>
    </div>
  );
}
