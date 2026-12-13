"use client";

import React from "react";
import Link from "next/link";
import { ProductImageDisplay } from "@/components/shared";
import { useRouter } from "next/navigation";
import {
  Check,
  Heart,
  ShoppingCart,
  Star,
  ShieldCheck,
  Shield,
  Zap,
} from "lucide-react";
import type { Product } from "@/types/ecommerce.types";
import { ROUTES } from "@/constants";
import { useCartStore, useWishlistStore, useAuthStore } from "@/stores";
import { useMounted } from "@/hooks";
import { cn } from "@/lib/utils";
import { useAddToCartMutation } from "@/services/api/cart/cartApi";
import { isUuid } from "@/lib/cart-helpers";
import {
  useAddToWishlistMutation,
  useRemoveWishlistItemMutation,
} from "@/services/api/wishlist/wishlistApi";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const router = useRouter();
  const mounted = useMounted();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);
  const isAdmin = user?.role === "admin";

  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleItem);
  const isInWishlistStore = useWishlistStore((state) => state.isInWishlist(product.id));
  const isWishlisted = mounted ? isInWishlistStore : false;

  const [addToCartMutation] = useAddToCartMutation();
  const [addToWishlistMutation] = useAddToWishlistMutation();
  const [removeWishlistItemMutation] = useRemoveWishlistItemMutation();

  const [isAdding, setIsAdding] = React.useState(false);
  const isOutOfStock = !product.inStock || product.stock <= 0;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (user?.role === "admin") {
      router.push("/dashboard/products");
      return;
    }
    if (isOutOfStock) return;

    setIsAdding(true);
    addItem(product, 1);
    if (isAuthenticated && isUuid(product.id)) {
      try {
        await addToCartMutation({ productId: product.id, quantity: 1 }).unwrap();
      } catch (err) {
        console.error("Failed to add to cart on server:", err);
      }
    }
    setTimeout(() => setIsAdding(false), 600);
  };

  const handleToggleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAdmin) {
      return;
    }

    const willBeWishlisted = !isWishlisted;
    toggleWishlist(product, !isAuthenticated);
    if (isAuthenticated && isUuid(product.id)) {
      try {
        if (willBeWishlisted) {
          await addToWishlistMutation({ productId: product.id }).unwrap();
        } else {
          await removeWishlistItemMutation(product.id).unwrap();
        }
      } catch (err: any) {
        console.error(
          "Failed to toggle wishlist on server:",
          err?.data?.message || err?.message || err
        );
      }
    }
  };

  const productUrl = ROUTES.PRODUCT_DETAIL(product.slug);

  return (
    <div
      className={cn(
        "group relative flex flex-col h-full rounded-3xl bg-card text-card-foreground p-3 sm:p-4 storefront-card hover:-translate-y-1",
        className
      )}
    >
      {/* Top Media Container */}
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-secondary/50 dark:bg-zinc-900/60">
        <Link href={productUrl} className="relative block h-full w-full">
          <ProductImageDisplay
            src={product.thumbnail}
            images={product.images}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className={cn(
              "object-cover transition-transform duration-500 ease-out group-hover:scale-105",
              isOutOfStock && "opacity-70 grayscale-[20%]"
            )}
          />
        </Link>

        {/* Status / Discount Badge */}
        {isOutOfStock ? (
          <div className="absolute top-2.5 left-2.5 rounded-full bg-[#18181b]/90 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-zinc-100 shadow-xs">
            Out of Stock
          </div>
        ) : product.discountPercentage && product.discountPercentage > 0 ? (
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 text-[11px] font-bold text-zinc-950 shadow-sm tabular-nums">
            <Zap className="h-3 w-3 fill-zinc-950" />
            <span>-{product.discountPercentage}%</span>
          </div>
        ) : product.badge ? (
          <div className="absolute top-2.5 left-2.5 rounded-full bg-[#18181b]/85 dark:bg-zinc-100/90 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-zinc-100 dark:text-zinc-900 shadow-sm">
            {product.badge}
          </div>
        ) : null}

        {/* Wishlist Quick Button */}
        {!isAdmin && (
          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={cn(
              "absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-card/90 dark:bg-zinc-900/85 backdrop-blur-md shadow-xs transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer",
              isWishlisted
                ? "ring-1 ring-red-500/30 text-red-600 dark:text-red-400"
                : "text-muted-foreground hover:text-red-600 dark:hover:text-red-400 hover:bg-card"
            )}
          >
            <Heart
              className={cn("h-4 w-4 transition-transform", isWishlisted && "fill-red-600 text-red-600 dark:fill-red-400 dark:text-red-400 scale-110")}
            />
          </button>
        )}
      </div>

      {/* Product Content Body */}
      <div className="flex flex-1 flex-col px-0.5 pt-3">
        {/* Brand & Subcategory */}
        <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <span className="font-bold uppercase tracking-wider text-muted-foreground truncate">
            {product.brand}
          </span>
          <span className="hidden sm:inline truncate max-w-[110px] text-[10px] text-muted-foreground">
            {product.specifications?.Subcategory || product.categoryName}
          </span>
        </div>

        {/* Title */}
        <div className="mt-1 h-9 sm:h-10 flex items-start">
          <Link
            href={productUrl}
            className="font-semibold text-[13px] sm:text-sm text-foreground line-clamp-2 hover:text-amber-700 dark:hover:text-amber-400 transition-colors leading-snug"
          >
            {product.name}
          </Link>
        </div>

        {/* Rating & Reviews */}
        <div className="mt-2 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1 shrink-0">
            <Star className="h-3 w-3 fill-amber-500 text-amber-600 dark:fill-amber-400 dark:text-amber-400" />
            <span className="font-bold text-foreground text-[11px] sm:text-xs tabular-nums">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-[10px] sm:text-[11px] text-muted-foreground tabular-nums">
              ({product.reviewCount})
            </span>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold truncate">
            <ShieldCheck className="h-3 w-3 shrink-0" />
            Genuine
          </span>
        </div>

        {/* Price & Add to Cart Footer */}
        <div className="mt-auto pt-3">
          <div className="pt-2.5 border-t border-border/50 flex items-center justify-between gap-2">
            <div className="min-w-0 flex-1 flex flex-col justify-center min-h-[34px] sm:min-h-[38px]">
              <div className="text-sm sm:text-base font-extrabold text-foreground tracking-tight truncate leading-tight tabular-nums">
                ৳{product.price.toLocaleString()}
              </div>
              {product.originalPrice && product.originalPrice > product.price ? (
                <div className="text-[11px] text-muted-foreground line-through truncate leading-none mt-1 tabular-nums">
                  ৳{product.originalPrice.toLocaleString()}
                </div>
              ) : null}
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!isAdmin && isOutOfStock}
              aria-label={
                isAdmin
                  ? "Manage in Admin Dashboard"
                  : isOutOfStock
                  ? "Out of stock"
                  : isAdding
                  ? "Added to cart"
                  : "Add to cart"
              }
              title={isAdmin ? "Admin Mode: Manage product in Dashboard" : undefined}
              className={cn(
                "shrink-0 flex h-8 w-8 sm:h-9 sm:w-auto items-center justify-center gap-1.5 rounded-full sm:px-3.5 text-xs font-bold transition-all duration-200",
                isAdmin
                  ? "bg-amber-500/15 text-amber-800 dark:text-amber-400 border border-amber-500/30 hover:bg-amber-500/25 cursor-pointer active:scale-95"
                  : isOutOfStock
                  ? "bg-secondary text-zinc-600 dark:text-zinc-400 cursor-not-allowed sm:px-3"
                  : isAdding
                  ? "bg-emerald-700 text-white shadow-xs cursor-pointer"
                  : "bg-[#18181b] text-white hover:bg-amber-500 hover:text-zinc-950 dark:bg-zinc-800 dark:text-zinc-100 dark:border dark:border-white/10 dark:hover:bg-amber-500 dark:hover:text-zinc-950 dark:hover:border-amber-500 shadow-xs active:scale-95 cursor-pointer"
              )}
            >
              {isAdmin ? (
                <>
                  <Shield className="h-3.5 w-3.5 stroke-[2.3]" />
                  <span className="hidden sm:inline">Admin</span>
                </>
              ) : isOutOfStock ? (
                <>
                  <ShoppingCart className="h-3.5 w-3.5 sm:hidden opacity-60" />
                  <span className="hidden sm:inline">Sold Out</span>
                </>
              ) : isAdding ? (
                <>
                  <Check className="h-3.5 w-3.5 stroke-[2.8]" />
                  <span className="hidden sm:inline">Added</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="h-3.5 w-3.5 stroke-[2.3]" />
                  <span className="hidden sm:inline">Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
