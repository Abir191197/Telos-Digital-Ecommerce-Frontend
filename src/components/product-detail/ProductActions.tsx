"use client";

import React from "react";
import Link from "next/link";
import {
  Minus,
  Plus,
  ShoppingCart,
  Heart,
  Zap,
  BellRing,
  ShieldCheck,
  LayoutDashboard,
  Truck,
  RotateCcw,
  ArrowDownRight,
} from "lucide-react";
import { Button } from "@/components/common";
import { cn } from "@/lib/utils";
import type { Product, ProductVariant } from "@/types/ecommerce.types";

interface ProductActionsProps {
  product: Product;
  selectedVariantId?: string;
  selectedVariant?: ProductVariant;
  onSelectVariant: (id: string) => void;
  currentPrice: number;
  quantity: number;
  onQuantityChange: (qty: number) => void;
  isAdding: boolean;
  onAddToCart: () => void;
  onBuyNow?: () => void;
  onOpenNotifyStock: () => void;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
  isAdmin?: boolean;
}

export function ProductActions({
  product,
  selectedVariantId,
  selectedVariant,
  onSelectVariant,
  currentPrice,
  quantity,
  onQuantityChange,
  isAdding,
  onAddToCart,
  onBuyNow,
  onOpenNotifyStock,
  isWishlisted,
  onToggleWishlist,
  isAdmin = false,
}: ProductActionsProps) {
  const variants = product.variants || [];
  const tags = (product.tags || []).filter(Boolean).slice(0, 4);
  const REDUNDANT_SPEC_KEY =
    /^(brand|category|shipping|delivery|dispatch|return|returns|warranty|availability)$/i;

  const specHighlights =
    variants.length === 0 && tags.length === 0
      ? Object.entries(product.specifications || {})
          .filter(([key, val]) => {
            if (!val || REDUNDANT_SPEC_KEY.test(key.trim())) return false;
            const trimmed = String(val).trim();
            return trimmed.length > 0 && trimmed.length <= 28;
          })
          .slice(0, 4)
      : [];

  const activeOriginalPrice = selectedVariant?.originalPrice || product.originalPrice;
  const discountAmount =
    activeOriginalPrice && activeOriginalPrice > currentPrice
      ? activeOriginalPrice - currentPrice
      : 0;
  const discountPercent =
    product.discountPercentage && product.discountPercentage > 0
      ? product.discountPercentage
      : activeOriginalPrice && discountAmount > 0
      ? Math.round((discountAmount / activeOriginalPrice) * 100)
      : 0;

  const activeStock =
    selectedVariant && (selectedVariant.stock ?? 0) > 0
      ? selectedVariant.stock
      : (product.stock || 0);
  const isOutOfStock = activeStock <= 0 && (!product.inStock || (product.stock ?? 0) <= 0);

  const handleJumpToGuarantees = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById("service-guarantees");
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between gap-4 pt-4">
      {/* Top Info Stack (8pt Grid Rhythm: 16px gaps) */}
      <div className="space-y-4">
        {/* Dedicated Price Row (High-Contrast Typography + Subtle Discount Pill) */}
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-border/50">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="font-mono text-3xl sm:text-[34px] font-black text-foreground tracking-tight tabular-nums leading-none">
              ৳{currentPrice.toLocaleString()}
            </span>

            {activeOriginalPrice && activeOriginalPrice > currentPrice && (
              <span className="font-mono text-sm sm:text-base text-zinc-500 dark:text-zinc-400 line-through font-medium tabular-nums">
                ৳{activeOriginalPrice.toLocaleString()}
              </span>
            )}

            {discountPercent > 0 && (
              <span className="self-center inline-flex items-center rounded-full bg-[#18181b] text-amber-400 dark:bg-amber-500 dark:text-zinc-950 px-2.5 py-0.5 text-xs font-bold tracking-tight tabular-nums">
                {discountPercent}% OFF
              </span>
            )}
          </div>

          {discountAmount > 0 && (
            <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 tabular-nums">
              Save ৳{discountAmount.toLocaleString()}
            </span>
          )}
        </div>

        {/* Dynamic Pills: Variants -> Tags -> Concise Key Specs */}
        {variants.length > 0 ? (
          <div className="space-y-2">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              Select Variant
            </span>

            <div className="flex flex-wrap gap-2">
              {variants.map((v: ProductVariant) => {
                const isSelected = selectedVariantId === v.id;
                const vPrice = v.price || product.price;
                const vStock = (v.stock ?? 0) > 0 ? v.stock : (product.stock || 0);
                const variantSoldOut = vStock <= 0;

                return (
                  <button
                    key={v.id}
                    type="button"
                    disabled={variantSoldOut}
                    onClick={() => onSelectVariant(v.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer border",
                      isSelected
                        ? "border-amber-500 bg-amber-500/12 text-amber-900 dark:text-amber-300"
                        : variantSoldOut
                        ? "bg-muted/20 text-muted-foreground/50 border-border/40 cursor-not-allowed line-through"
                        : "bg-card/70 text-foreground border-border/80 hover:border-foreground/40"
                    )}
                  >
                    <span>
                      {v.name || [v.color, v.size, v.weight].filter(Boolean).join(" / ")}
                    </span>

                    {vPrice !== product.price && (
                      <span className="text-[11px] font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                        ৳{vPrice.toLocaleString()}
                      </span>
                    )}

                    {variantSoldOut && (
                      <span className="text-[10px] uppercase font-bold text-red-700 dark:text-red-400 ml-0.5">
                        Sold Out
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ) : tags.length > 0 ? (
          <div className="space-y-2">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              Highlights
            </span>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold border border-border/80 bg-card/70 text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ) : specHighlights.length > 0 ? (
          <div className="space-y-2">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
              Key Specs
            </span>
            <div className="flex flex-wrap gap-2">
              {specHighlights.map(([key, val]) => (
                <span
                  key={key}
                  className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold border border-border/80 bg-card/70 text-foreground"
                >
                  <span className="text-zinc-500 dark:text-zinc-400 font-medium">{key}:</span>
                  <span>{String(val)}</span>
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {/* Concise Lead Description */}
        {product.shortDescription && (
          <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed line-clamp-3">
            {product.shortDescription}
          </p>
        )}
      </div>

      {/* Bottom Purchase & Trust Block (anchored flush with gallery bottom) */}
      <div className="space-y-4">
        {/* Availability, Quantity & Primary Purchase CTAs */}
        {isAdmin ? (
          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-xs">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Administrator Preview Mode</span>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Checkout and cart actions are reserved for customer accounts.
            </p>
            <Button asChild variant="amber" size="sm" className="rounded-xl font-semibold">
              <Link href="/dashboard/products">
                <LayoutDashboard className="h-4 w-4 mr-1.5" />
                Manage in Admin Portal
              </Link>
            </Button>
          </div>
        ) : isOutOfStock ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-red-700 dark:text-red-400">
              <span className="h-2 w-2 rounded-full bg-red-600 dark:bg-red-400" />
              <span>Out of Stock</span>
            </div>

            {/* Out of Stock 50/50: Add to Wishlist + Notify Me */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onToggleWishlist}
                className={cn(
                  "inline-flex items-center justify-center gap-2 h-11 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer px-3",
                  isWishlisted
                    ? "border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-400"
                    : "border-border bg-card/80 hover:bg-card text-foreground"
                )}
              >
                <Heart
                  className={cn(
                    "h-4 w-4 shrink-0",
                    isWishlisted && "fill-red-600 text-red-600 dark:fill-red-400 dark:text-red-400"
                  )}
                />
                <span className="truncate">
                  {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
                </span>
              </button>

              <Button
                type="button"
                variant="amber"
                size="lg"
                onClick={onOpenNotifyStock}
                className="w-full h-11 rounded-xl text-xs sm:text-sm font-bold"
              >
                <BellRing className="h-4 w-4 shrink-0" />
                <span className="truncate">Notify Me</span>
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Single-Line Stock Availability (Left) + Quantity Stepper (Right) */}
            <div className="flex items-center justify-between gap-4">
              <div className="text-sm">
                <strong className="font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {activeStock}
                </strong>{" "}
                <span className="text-zinc-600 dark:text-zinc-400 font-medium">
                  (Available)
                </span>
                {activeStock > 0 && quantity >= activeStock && (
                  <span className="ml-2 text-xs font-medium text-amber-700 dark:text-amber-400">
                    · Max selected
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs sm:text-sm font-medium text-foreground">
                  Quantity
                </span>
                <div
                  aria-label="Quantity selector"
                  className="flex items-center h-9 rounded-xl bg-card/80 border border-border/80 px-1"
                >
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    disabled={quantity <= 1}
                    onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-foreground hover:bg-muted disabled:opacity-30 cursor-pointer transition-colors"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-8 text-center text-sm font-bold text-foreground tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    disabled={quantity >= activeStock}
                    onClick={() => onQuantityChange(Math.min(activeStock, quantity + 1))}
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-zinc-600 dark:text-zinc-400 hover:text-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Default In-Stock 50/50 Primary CTAs: Add to Cart + Buy Now */}
            <div className="grid grid-cols-2 gap-3">
              <Button
                type="button"
                variant={isAdding ? "default" : "amber"}
                size="lg"
                onClick={onAddToCart}
                className={cn(
                  "w-full h-11 rounded-xl text-xs sm:text-sm font-bold transition-colors",
                  isAdding && "bg-emerald-700 text-white hover:bg-emerald-600"
                )}
              >
                <ShoppingCart className="h-4 w-4 shrink-0" />
                <span className="truncate">
                  {isAdding ? "Added!" : "Add to Cart"}
                </span>
              </Button>

              <Button
                type="button"
                variant="default"
                size="lg"
                onClick={onBuyNow}
                className="w-full h-11 rounded-xl text-xs sm:text-sm font-bold bg-[#18181b] text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors cursor-pointer"
              >
                <Zap className="h-4 w-4 text-amber-400 dark:text-amber-700 shrink-0" />
                <span className="truncate">Buy Now</span>
              </Button>
            </div>
          </div>
        )}

        {/* Balanced 3-Column Clickable Service Strip (Proper Separation + Height, Jumps to 4 Trust Cards) */}
        <a
          href="#service-guarantees"
          onClick={handleJumpToGuarantees}
          className="group grid grid-cols-3 divide-x divide-border/50 rounded-2xl bg-card/70 dark:bg-card/45 hover:bg-card border border-border/60 hover:border-amber-500/40 py-3.5 transition-all"
        >
          <div className="flex items-center justify-center gap-2.5 px-2.5 sm:px-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/12 text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-foreground leading-tight truncate">
                Official Warranty
              </p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-tight truncate mt-0.5">
                100% Authentic
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2.5 px-2.5 sm:px-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-500/12 text-amber-700 dark:text-amber-400">
              <Truck className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-foreground leading-tight truncate">
                24–48h Delivery
              </p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-tight truncate mt-0.5">
                Nationwide BD
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2.5 px-2.5 sm:px-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-500/12 text-blue-700 dark:text-blue-400">
              <RotateCcw className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-foreground leading-tight truncate">
                7-Day Swap
              </p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-tight truncate mt-0.5">
                Easy Returns
              </p>
            </div>
            <ArrowDownRight className="hidden sm:block h-3.5 w-3.5 shrink-0 text-zinc-400 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </div>
        </a>
      </div>
    </div>
  );
}
