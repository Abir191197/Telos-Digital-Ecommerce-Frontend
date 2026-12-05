"use client";

import React from "react";
import Link from "next/link";
import {
  Minus,
  Plus,
  ShoppingCart,
  Zap,
  BellRing,
  ShieldCheck,
  LayoutDashboard,
  Ticket,
  Check,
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
  onOpenNotifyStock: () => void;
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
  onOpenNotifyStock,
  isAdmin = false,
}: ProductActionsProps) {
  const variants = product.variants || [];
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

  return (
    <div className="rounded-2xl border border-border/70 bg-card p-5 space-y-5 shadow-xs">
      {/* Price, Savings & Stock Status Header */}
      <div className="space-y-3 pb-4 border-b border-border/50">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="text-3xl font-bold text-foreground tracking-tight tabular-nums">
              ৳{currentPrice.toLocaleString()}
            </span>
            {activeOriginalPrice && activeOriginalPrice > currentPrice && (
              <>
                <span className="text-sm text-muted-foreground line-through font-medium tabular-nums">
                  ৳{activeOriginalPrice.toLocaleString()}
                </span>
                <span className="rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-400 px-2 py-0.5 text-[11px] font-semibold">
                  {discountPercent > 0 ? `${discountPercent}% OFF · ` : ""}Save ৳
                  {discountAmount.toLocaleString()}
                </span>
              </>
            )}
          </div>

          {!isOutOfStock ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              In Stock ({activeStock})
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
              Out of Stock
            </span>
          )}
        </div>

        {/* Integrated Voucher Ribbon */}
        {product.hasVoucher && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-400 font-medium">
            <Ticket className="h-3.5 w-3.5 shrink-0 text-amber-500" />
            <span>
              Voucher:{" "}
              <strong className="font-semibold">
                {product.voucherDiscountType === "PERCENTAGE"
                  ? `${product.voucherDiscountValue}% OFF`
                  : `৳${product.voucherDiscountValue} OFF`}
              </strong>
              {product.voucherCouponCode ? ` (Code: ${product.voucherCouponCode})` : ""}
            </span>
          </div>
        )}
      </div>

      {/* Edition / Variant Selector */}
      {variants.length > 0 && (
        <div className="space-y-2">
          <span className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Variant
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
                    "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer border",
                    isSelected
                      ? "border-amber-500 bg-amber-500/10 text-foreground"
                      : variantSoldOut
                      ? "bg-muted/20 text-muted-foreground/50 border-border/40 cursor-not-allowed line-through"
                      : "bg-background text-muted-foreground border-border/70 hover:border-foreground/30 hover:text-foreground"
                  )}
                >
                  {isSelected && (
                    <Check className="h-3.5 w-3.5 stroke-[2.5] text-amber-600 dark:text-amber-400 shrink-0" />
                  )}
                  <span>
                    {v.name || [v.color, v.size, v.weight].filter(Boolean).join(" / ")}
                  </span>

                  {vPrice !== product.price && (
                    <span className="text-[11px] font-mono text-muted-foreground">
                      ৳{vPrice.toLocaleString()}
                    </span>
                  )}

                  {variantSoldOut && (
                    <span className="text-[9px] uppercase font-bold text-rose-500 ml-1">
                      Sold Out
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Actions Block: Admin / Out of Stock / Organized Quantity + 50/50 CTAs */}
      {isAdmin ? (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 space-y-3">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-semibold text-xs">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>Administrator Preview Mode</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Checkout and cart actions are reserved for customer accounts. Manage inventory and pricing from the Admin Portal.
          </p>
          <Button asChild variant="amber" size="sm" className="rounded-xl font-semibold">
            <Link href="/dashboard/products">
              <LayoutDashboard className="h-4 w-4 mr-1.5" />
              Manage in Admin Portal
            </Link>
          </Button>
        </div>
      ) : isOutOfStock ? (
        <div className="space-y-2 pt-1">
          <Button
            type="button"
            variant="amber"
            size="lg"
            onClick={onOpenNotifyStock}
            className="w-full h-11 rounded-xl font-semibold"
          >
            <BellRing className="h-4 w-4" />
            <span>Notify Me When In Stock</span>
          </Button>
          <p className="text-center text-[11px] text-muted-foreground">
            Get an instant alert when fresh stock arrives.
          </p>
        </div>
      ) : (
        <div className="space-y-3.5 pt-3 border-t border-border/50">
          {/* Quantity Row + Live Subtotal */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Quantity
              </span>
              <div
                aria-label="Quantity selector"
                className="flex items-center h-9 rounded-xl bg-background border border-border/80 px-1"
              >
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 cursor-pointer transition-colors"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-xs font-bold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  disabled={quantity >= activeStock}
                  onClick={() => onQuantityChange(Math.min(activeStock, quantity + 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="text-right text-xs">
              <span className="text-muted-foreground">Subtotal: </span>
              <span className="font-bold text-foreground tabular-nums">
                ৳{(currentPrice * quantity).toLocaleString()}
              </span>
            </div>
          </div>

          {activeStock > 0 && quantity >= activeStock && (
            <p className="text-[11px] font-medium text-amber-600 dark:text-amber-400">
              Max available stock ({activeStock}) selected
            </p>
          )}

          {/* Balanced 2-Column Purchase CTAs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Button
              type="button"
              variant={isAdding ? "default" : "amber"}
              size="lg"
              onClick={onAddToCart}
              className={cn(
                "w-full h-11 rounded-xl font-semibold transition-colors",
                isAdding && "bg-emerald-600 text-white hover:bg-emerald-700"
              )}
            >
              <ShoppingCart className="h-4 w-4" />
              <span>{isAdding ? "Added to Cart!" : "Add to Cart"}</span>
            </Button>

            <Button
              asChild
              variant="default"
              size="lg"
              className="w-full h-11 rounded-xl font-semibold bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200 transition-colors"
            >
              <Link
                href={`/checkout?directProduct=${product.slug}&qty=${quantity}${
                  selectedVariant ? `&variantId=${selectedVariant.id}` : ""
                }`}
              >
                <Zap className="h-4 w-4 text-amber-400 dark:text-amber-600" />
                <span>Buy Now</span>
              </Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
