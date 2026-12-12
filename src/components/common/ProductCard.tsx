"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ProductImageDisplay } from "@/components/shared";
import { useRouter } from "next/navigation";
import {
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

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (user?.role === "admin") {
      router.push("/dashboard/products");
      return;
    }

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
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-muted/40 dark:bg-zinc-900/60">
        <Link href={productUrl} className="relative block h-full w-full">
          <ProductImageDisplay
            src={product.thumbnail}
            images={product.images}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Discount Badge */}
        {product.discountPercentage && product.discountPercentage > 0 ? (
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
              "absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-background/85 backdrop-blur-md shadow-sm transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer",
              isWishlisted
                ? "text-red-700 dark:text-red-400 bg-red-500/15"
                : "text-muted-foreground hover:text-red-600 dark:hover:text-red-400 hover:bg-background"
            )}
          >
            <Heart
              className={cn("h-4 w-4 transition-transform", isWishlisted && "fill-red-600 text-red-600 dark:fill-red-400 dark:text-red-400 scale-110")}
            />
          </button>
        )}
      </div>

      {/* Product Content Body */}
      <div className="flex flex-1 flex-col px-1 pt-3 pb-1">
        {/* Brand & Subcategory */}
        <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <span className="font-bold uppercase tracking-wider text-muted-foreground">
            {product.brand}
          </span>
          <span className="truncate max-w-[110px] text-[10px] text-muted-foreground">
            {product.specifications?.Subcategory || product.categoryName}
          </span>
        </div>

        {/* Title */}
        <div className="mt-1 h-10 flex items-start">
          <Link
            href={productUrl}
            className="font-semibold text-sm text-foreground line-clamp-2 hover:text-amber-700 dark:hover:text-amber-400 transition-colors leading-snug"
          >
            {product.name}
          </Link>
        </div>

        {/* Rating & Reviews */}
        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <div className="flex items-center gap-1 shrink-0">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span className="font-bold text-foreground text-[11px] sm:text-xs tabular-nums">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-[10px] sm:text-[11px] text-muted-foreground tabular-nums">
              ({product.reviewCount})
            </span>
          </div>
          <span className="hidden xs:inline-flex items-center gap-1 text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold truncate">
            <ShieldCheck className="h-3 w-3 shrink-0" />
            Genuine
          </span>
        </div>

        {/* Price & Add to Cart Footer */}
        <div className="mt-auto pt-3 flex items-center justify-between gap-2">
          <div className="min-w-0 flex-1 flex flex-col justify-center">
            <div className="text-xs sm:text-base font-extrabold text-foreground tracking-tight truncate leading-tight tabular-nums">
              ৳{product.price.toLocaleString()}
            </div>
            {product.originalPrice && product.originalPrice > product.price ? (
              <div className="text-[10px] sm:text-[11px] text-muted-foreground line-through truncate leading-none mt-1 tabular-nums">
                ৳{product.originalPrice.toLocaleString()}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={user?.role === "admin" ? "Manage in Admin Dashboard" : "Add to cart"}
            title={user?.role === "admin" ? "Admin Mode: Manage product in Dashboard" : undefined}
            className={cn(
              "shrink-0 flex h-7 sm:h-9 items-center justify-center gap-1 sm:gap-1.5 rounded-full px-2 sm:px-4 text-[10px] sm:text-xs font-bold transition-all duration-200 active:scale-95 cursor-pointer",
              user?.role === "admin"
                ? "bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30 hover:bg-amber-500/25"
                : isAdding
                ? "bg-emerald-700 text-white shadow-xs"
                : "bg-foreground text-background hover:bg-amber-500 hover:text-zinc-950 hover:scale-105 shadow-xs"
            )}
          >
            {user?.role === "admin" ? (
              <>
                <Shield className="h-3 w-3 sm:h-3.5 sm:w-3.5 stroke-[2.3]" />
                <span>Admin</span>
              </>
            ) : (
              <>
                <ShoppingCart className="h-3 w-3 sm:h-3.5 sm:w-3.5 stroke-[2.3]" />
                <span>{isAdding ? "Added" : "Add"}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
