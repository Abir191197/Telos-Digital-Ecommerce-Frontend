"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Star, Share2, Heart, Edit3, Check } from "lucide-react";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";
import type { Product, ProductVariant } from "@/types/ecommerce.types";

interface ProductInfoProps {
  product: Product;
  selectedVariant?: ProductVariant;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
  onShare: () => void;
  showShareToast: boolean;
}

export function ProductInfo({
  product,
  selectedVariant,
  isWishlisted,
  onToggleWishlist,
  onShare,
  showShareToast,
}: ProductInfoProps) {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const hasAdminStoreRole =
      isAuthenticated &&
      (user?.role === "admin" || (user as { role?: string })?.role === "SUPER_ADMIN");

    const hasAdminCookie =
      typeof document !== "undefined" &&
      document.cookie
        .split(";")
        .some((item) => {
          const cookie = item.trim();
          return (
            cookie.startsWith("authRole=SUPER_ADMIN") ||
            cookie.startsWith("authRole=ADMIN")
          );
        });

    setIsAdmin(Boolean(hasAdminStoreRole || hasAdminCookie));
  }, [isAuthenticated, user]);

  const activeSku = selectedVariant?.sku || product.sku;

  return (
    <div className="space-y-3">
      {/* Top Eyebrow & Utility Actions */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          {product.brand && (
            <Link
              href={product.brandSlug ? ROUTES.BRAND_DETAIL(product.brandSlug) : ROUTES.PRODUCTS}
              className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 hover:underline truncate"
            >
              {product.brand} Official
            </Link>
          )}

          {product.badge && (
            <span className="inline-flex items-center rounded-md bg-rose-500/10 text-rose-600 dark:text-rose-400 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide">
              {product.badge}
            </span>
          )}
        </div>

        {/* Share, Wishlist & Admin Edit Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          {isAdmin && (
            <Link
              href={`/dashboard/products/${product.slug}/edit`}
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer mr-1"
              title="Edit product in Admin Dashboard"
            >
              <Edit3 className="h-3.5 w-3.5" />
              <span>Edit</span>
            </Link>
          )}

          <button
            type="button"
            onClick={onShare}
            aria-label="Share product"
            title={showShareToast ? "Link copied" : "Share product"}
            className={cn(
              "inline-flex h-8 items-center justify-center rounded-full border border-border/70 bg-card text-muted-foreground hover:text-foreground hover:border-border transition-colors cursor-pointer",
              showShareToast ? "px-2.5 gap-1 text-emerald-600 dark:text-emerald-400 border-emerald-500/40" : "w-8"
            )}
          >
            {showShareToast ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span className="text-[11px] font-medium">Copied</span>
              </>
            ) : (
              <Share2 className="h-3.5 w-3.5" />
            )}
          </button>

          {!isAdmin && (
            <button
              type="button"
              onClick={onToggleWishlist}
              aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full border border-border/70 bg-card transition-colors cursor-pointer",
                isWishlisted
                  ? "text-rose-600 border-rose-500/30 bg-rose-500/5"
                  : "text-muted-foreground hover:text-rose-600 hover:border-border"
              )}
            >
              <Heart className={cn("h-3.5 w-3.5", isWishlisted && "fill-rose-600 text-rose-600")} />
            </button>
          )}
        </div>
      </div>

      {/* Product Title */}
      <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-[1.18]">
        {product.name}
      </h1>

      {/* Rating Anchor, Category & SKU Line */}
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted-foreground">
        <a
          href="#reviews"
          className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
        >
          <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
          <span className="font-semibold tabular-nums">{(product.rating || 5.0).toFixed(1)}</span>
          <span className="text-muted-foreground underline decoration-border underline-offset-4">
            ({product.reviewCount || 0} {product.reviewCount === 1 ? "review" : "reviews"})
          </span>
        </a>

        <span className="text-border">•</span>
        <Link
          href={ROUTES.CATEGORY_DETAIL(product.categorySlug)}
          className="hover:text-foreground transition-colors"
        >
          {product.categoryName}
        </Link>

        {product.subCategoryName && (
          <>
            <span className="text-border">•</span>
            <span>{product.subCategoryName}</span>
          </>
        )}

        {activeSku && (
          <>
            <span className="text-border">•</span>
            <span className="font-mono text-[11px] text-muted-foreground/80">
              SKU: {activeSku}
            </span>
          </>
        )}
      </div>

      {/* Short Lead Description */}
      {product.shortDescription && (
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 pt-0.5">
          {product.shortDescription}
        </p>
      )}
    </div>
  );
}
