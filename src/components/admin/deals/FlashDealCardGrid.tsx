"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckSquare, Square, Flame, Zap, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { Product } from "@/types/ecommerce.types";
import { ROUTES } from "@/constants";

interface FlashDealCardGridProps {
  products: Product[];
  selectedIds: string[];
  updatingId: string | null;
  onToggleSelect: (id: string) => void;
  onToggleFlashDeal: (product: Product) => void;
  onToggleHomepageFeatured: (product: Product) => void;
}

/**
 * Desktop card grid view for Flash Deals management.
 */
export function FlashDealCardGrid({
  products,
  selectedIds,
  updatingId,
  onToggleSelect,
  onToggleFlashDeal,
  onToggleHomepageFeatured,
}: FlashDealCardGridProps) {
  if (products.length === 0) {
    return (
      <div className="hidden md:block p-12 text-center text-muted-foreground text-xs rounded-2xl bg-card border-none admin-surface">
        No products found matching filters
      </div>
    );
  }

  return (
    <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {products.map((prod) => {
        const isSelected = selectedIds.includes(prod.id);
        const isUpdating = updatingId === prod.id;
        const sellingPrice = Number(prod.price) || 0;
        const originalPrice = prod.originalPrice
          ? Number(prod.originalPrice)
          : null;
        const discount =
          originalPrice && originalPrice > sellingPrice
            ? Math.round(((originalPrice - sellingPrice) / originalPrice) * 100)
            : prod.discountPercentage || 0;

        const isInFlashDeals = Boolean(prod.isFlashDeal);
        const isFeaturedOnHome = Boolean(prod.isFeatured && prod.isFlashDeal);

        return (
          <div
            key={prod.id}
            className={cn(
              "rounded-2xl bg-card border-none admin-card p-4 flex flex-col justify-between gap-3 transition-all",
              isSelected && "ring-2 ring-amber-500 bg-amber-500/[0.02]",
              isUpdating && "opacity-60 pointer-events-none"
            )}
          >
            <div className="space-y-3">
              {/* Top media + metadata */}
              <div className="flex gap-3 items-start">
                <div className="relative h-16 w-16 rounded-xl bg-muted/40 overflow-hidden shrink-0">
                  <Image
                    src={prod.thumbnail}
                    alt={prod.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                  <button
                    type="button"
                    onClick={() => onToggleSelect(prod.id)}
                    aria-label="Select row"
                    className="absolute top-1 left-1 z-10 p-1 rounded-lg bg-black/45 backdrop-blur-xs text-white/90 hover:text-amber-400 cursor-pointer"
                  >
                    {isSelected ? (
                      <CheckSquare className="h-3.5 w-3.5 text-amber-400" />
                    ) : (
                      <Square className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-1.5 text-[11px]">
                    <span className="text-muted-foreground truncate">
                      {prod.categoryName || "Uncategorized"}
                    </span>
                    <span className="text-amber-600 dark:text-amber-400 font-medium shrink-0">
                      {prod.brand || "Generic"}
                    </span>
                  </div>

                  <Link
                    href={ROUTES.PRODUCT_DETAIL(prod.slug)}
                    target="_blank"
                    className="font-semibold text-foreground text-xs leading-snug line-clamp-2 inline-flex items-start gap-1 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                  >
                    <span>{prod.name}</span>
                    <ExternalLink className="h-3 w-3 shrink-0 mt-0.5 text-muted-foreground" />
                  </Link>
                </div>
              </div>

              {/* Price + Stock */}
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/30">
                <div className="flex items-baseline gap-1.5 flex-wrap tabular-nums">
                  <span className="font-bold text-sm text-foreground">
                    ৳{sellingPrice.toLocaleString()}
                  </span>
                  {originalPrice && originalPrice > sellingPrice ? (
                    <>
                      <span className="text-[11px] text-muted-foreground line-through">
                        ৳{originalPrice.toLocaleString()}
                      </span>
                      <span className="rounded bg-amber-500/15 text-amber-600 dark:text-amber-400 text-[10px] font-semibold px-1.5 py-0.5">
                        -{discount}%
                      </span>
                    </>
                  ) : null}
                </div>

                <span
                  className={cn(
                    "inline-flex items-center px-2 py-0.5 rounded-md text-[10.5px] font-medium tabular-nums shrink-0",
                    prod.stock > 10
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                      : prod.stock > 0
                      ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                      : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
                  )}
                >
                  {prod.stock} units
                </span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-border/30">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onToggleFlashDeal(prod)}
                  disabled={isUpdating}
                  role="switch"
                  aria-checked={isInFlashDeals}
                  aria-label={`Toggle Flash Deals for ${prod.name}`}
                  className={cn(
                    "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200",
                    isInFlashDeals ? "bg-amber-500" : "bg-zinc-300 dark:bg-zinc-700"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform duration-200",
                      isInFlashDeals ? "translate-x-4" : "translate-x-0"
                    )}
                  />
                </button>
                <span className="text-[11px] font-medium text-foreground inline-flex items-center gap-1">
                  <Zap className="h-3 w-3 text-amber-500" />
                  Deal
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onToggleHomepageFeatured(prod)}
                  disabled={isUpdating}
                  role="switch"
                  aria-checked={isFeaturedOnHome}
                  aria-label={`Toggle Homepage Feature for ${prod.name}`}
                  className={cn(
                    "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200",
                    isFeaturedOnHome ? "bg-amber-500" : "bg-zinc-300 dark:bg-zinc-700"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform duration-200",
                      isFeaturedOnHome ? "translate-x-4" : "translate-x-0"
                    )}
                  />
                </button>
                <span className="text-[11px] font-medium text-foreground inline-flex items-center gap-1">
                  <Flame className="h-3 w-3 text-amber-500" />
                  Home
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
