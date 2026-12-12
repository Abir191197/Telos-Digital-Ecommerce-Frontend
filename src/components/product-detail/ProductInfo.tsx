"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Star, ArrowDownRight, Edit3, Share2, Heart, Check, ShieldCheck } from "lucide-react";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/auth.store";
import { useGetProductReviewsQuery } from "@/services/api/reviews/reviewApi";
import type { Product, ProductVariant } from "@/types/ecommerce.types";

interface ProductInfoProps {
  product: Product;
  selectedVariant?: ProductVariant;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
  onShare: () => void;
  showShareToast: boolean;
}

function ProductStarStrip({ rating }: { rating: number }) {
  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
      role="img"
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const fillRatio = Math.max(0, Math.min(1, rating - (star - 1)));
        const fillPercent = Math.round(fillRatio * 100);

        return (
          <span key={star} className="relative inline-flex h-4 w-4 shrink-0">
            <Star className="h-4 w-4 fill-zinc-200 text-zinc-200 dark:fill-zinc-700 dark:text-zinc-700" />
            {fillPercent > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fillPercent}%` }}
              >
                <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export function ProductInfo({
  product,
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

  const { data: reviewsData } = useGetProductReviewsQuery(product.id, {
    skip: !product?.id,
  });

  const liveReviews = reviewsData?.data ?? product.reviews;
  const reviewCount = liveReviews
    ? liveReviews.length
    : (product.reviewCount ?? 0);
  const displayRating =
    typeof reviewsData?.averageRating === "number"
      ? reviewsData.averageRating
      : (product.rating ?? 0);

  const handleJumpToReviews = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById("reviews");
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="space-y-2 pb-4 border-b border-border/60">
      {/* Row 1: Brand Eyebrow (Left) + Share, Wishlist & Admin Edit Icons (Top-Right) */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          {product.brand && (
            <Link
              href={
                product.brandSlug
                  ? ROUTES.BRAND_DETAIL(product.brandSlug)
                  : ROUTES.PRODUCTS
              }
              className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 hover:underline truncate"
            >
              {product.brand}
            </Link>
          )}

          {product.badge && (
            <span className="inline-flex items-center rounded-full bg-amber-500/12 text-amber-800 dark:text-amber-300 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide shrink-0">
              {product.badge}
            </span>
          )}
        </div>

        {/* Top-Right Utility Controls: Admin Edit, Share & Wishlist Icon */}
        <div className="flex items-center gap-1.5 shrink-0">
          {isAdmin && (
            <Link
              href={`/dashboard/products/${product.slug}/edit`}
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 px-3 py-1 text-xs font-bold transition-colors mr-1"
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
              "inline-flex h-8 items-center justify-center rounded-full border border-border/70 bg-card/80 hover:bg-card text-zinc-600 dark:text-zinc-400 hover:text-foreground transition-colors cursor-pointer",
              showShareToast
                ? "px-2.5 gap-1 text-emerald-700 dark:text-emerald-400 border-emerald-500/40"
                : "w-8"
            )}
          >
            {showShareToast ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span className="text-[11px] font-semibold">Copied</span>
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
              title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full border bg-card/80 hover:bg-card transition-colors cursor-pointer",
                isWishlisted
                  ? "text-red-700 dark:text-red-400 border-red-500/40 bg-red-500/10"
                  : "border-border/70 text-zinc-600 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400"
              )}
            >
              <Heart
                className={cn(
                  "h-3.5 w-3.5",
                  isWishlisted && "fill-red-600 text-red-600 dark:fill-red-400 dark:text-red-400"
                )}
              />
            </button>
          )}
        </div>
      </div>

      {/* Row 2: Crisp Product Title */}
      <h1 className="text-2xl sm:text-[28px] font-extrabold tracking-tight text-foreground leading-snug">
        {product.name}
      </h1>

      {/* Row 3: Reviews Jump Link (when reviews exist) or Positive Warranty Cue + Category Pill */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        {reviewCount > 0 ? (
          <a
            href="#reviews"
            onClick={handleJumpToReviews}
            className="group inline-flex items-center gap-2 rounded-md text-xs sm:text-sm text-foreground hover:text-amber-700 dark:hover:text-amber-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40"
          >
            <ProductStarStrip rating={displayRating} />
            <span className="font-bold tabular-nums">
              {reviewCount.toLocaleString()}
            </span>
            <span className="text-zinc-600 dark:text-zinc-400 font-medium group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
              {reviewCount === 1 ? "Review" : "Reviews"}
            </span>
            <ArrowDownRight className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span>{product.warranty || "Official BD Warranty"}</span>
          </span>
        )}

        {product.categoryName && (
          <Link
            href={ROUTES.CATEGORY_DETAIL(product.categorySlug)}
            className="inline-flex items-center rounded-full border border-border/80 bg-card/60 hover:bg-card px-3 py-1 text-xs font-semibold text-foreground transition-colors"
          >
            {product.categoryName}
          </Link>
        )}
      </div>
    </div>
  );
}
