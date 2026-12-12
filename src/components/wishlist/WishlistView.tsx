"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useWishlistStore, useCartStore, useAuthStore } from "@/stores";
import { useMounted } from "@/hooks";
import { ROUTES } from "@/constants";
import { useGetProductsQuery } from "@/services/api/products/productApi";
import {
  useClearWishlistMutation,
  useGetMyWishlistQuery,
  useRemoveWishlistItemMutation,
} from "@/services/api/wishlist/wishlistApi";
import { useAddToCartMutation } from "@/services/api/cart/cartApi";
import { isUuid } from "@/lib/cart-helpers";
import { TrustGuaranteeCards, SupportAndHelpstrip } from "@/components/shared";
import { LazyMotion, domAnimation, type Variants } from "framer-motion";
import { Loader2, CheckCircle2 } from "lucide-react";
import type { Product } from "@/types/ecommerce.types";

import {
  WishlistEmptyState,
  WishlistHeader,
  WishlistCardGrid,
  WishlistListRow,
} from "./";

const INITIAL_BATCH_SIZE = 10;
const LOAD_MORE_BATCH_SIZE = 6;

const fadeUpAnim: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  },
};

export function WishlistView() {
  const mounted = useMounted();
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isAdmin = user?.role === "admin";

  const isCustomer = isAuthenticated && !isAdmin;
  const { isLoading: isServerWishlistLoading, isFetching: isServerWishlistFetching } =
    useGetMyWishlistQuery(undefined, {
      skip: !isCustomer,
    });

  const items = useWishlistStore((state) => state.items);
  const hasHydrated = useWishlistStore((state) => state._hasHydrated);
  const removeItem = useWishlistStore((state) => state.removeItem);
  const clearWishlist = useWishlistStore((state) => state.clearWishlist);
  const addToCart = useCartStore((state) => state.addItem);

  const [removeWishlistItemMutation] = useRemoveWishlistItemMutation();
  const [clearWishlistMutation] = useClearWishlistMutation();
  const [addToCartMutation] = useAddToCartMutation();

  useEffect(() => {
    if (mounted && isAdmin) {
      router.replace(ROUTES.DASHBOARD);
    }
  }, [mounted, isAdmin, router]);

  // State
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const [allMoved, setAllMoved] = useState(false);

  // Infinite Scroll State (active when items.length > 10)
  const [visibleCount, setVisibleCount] = useState<number>(INITIAL_BATCH_SIZE);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loadMoreTriggerRef = useRef<HTMLDivElement | null>(null);

  const isInfiniteScrollActive = items.length > INITIAL_BATCH_SIZE;
  const displayedItems = useMemo(() => {
    if (!isInfiniteScrollActive) return items;
    return items.slice(0, visibleCount);
  }, [items, visibleCount, isInfiniteScrollActive]);

  const hasMore = isInfiniteScrollActive && visibleCount < items.length;

  useEffect(() => {
    if (!hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first?.isIntersecting && !isLoadingMore) {
          setIsLoadingMore(true);
          setTimeout(() => {
            setVisibleCount((prev) => Math.min(prev + LOAD_MORE_BATCH_SIZE, items.length));
            setIsLoadingMore(false);
          }, 400);
        }
      },
      { rootMargin: "150px" }
    );

    const currentRef = loadMoreTriggerRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [hasMore, isLoadingMore, items.length]);

  const handleUpdateQuantity = (id: string, delta: number, maxStock: number = 99) => {
    setQuantities((prev) => {
      const curr = prev[id] || 1;
      const next = Math.max(1, Math.min(curr + delta, maxStock));
      return { ...prev, [id]: next };
    });
  };

  // Quick count of in-stock items
  const inStockCount = useMemo(() => {
    return items.filter((p) => p.inStock && p.stock > 0).length;
  }, [items]);

  const handleRemoveWishlistItem = async (productId: string) => {
    removeItem(productId);
    if (isCustomer && isUuid(productId)) {
      try {
        await removeWishlistItemMutation(productId).unwrap();
      } catch (err) {
        console.error("Failed to remove wishlist item on server:", err);
      }
    }
  };

  const handleClearWishlist = async () => {
    clearWishlist();
    if (isCustomer) {
      try {
        await clearWishlistMutation().unwrap();
      } catch (err) {
        console.error("Failed to clear wishlist on server:", err);
      }
    }
  };

  // Handler: Move single item to cart
  const handleMoveToCart = async (product: Product) => {
    addToCart(product, 1);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1200);
    if (isCustomer && isUuid(product.id)) {
      try {
        await addToCartMutation({ productId: product.id, quantity: 1 }).unwrap();
      } catch (err) {
        console.error("Failed to add wishlist item to server cart:", err);
      }
    }
  };

  const handleAddToCartWithQty = async (product: Product, qty: number) => {
    addToCart(product, qty);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1200);
    if (isCustomer && isUuid(product.id)) {
      try {
        await addToCartMutation({ productId: product.id, quantity: qty }).unwrap();
      } catch (err) {
        console.error("Failed to add wishlist item to server cart:", err);
      }
    }
  };

  // Handler: Move all currently in-stock items to cart
  const handleMoveAllToCart = async () => {
    const inStockItems = items.filter((p) => p.inStock && p.stock > 0);
    inStockItems.forEach((p) => addToCart(p, 1));
    setAllMoved(true);
    setTimeout(() => setAllMoved(false), 2000);
    if (isCustomer) {
      for (const p of inStockItems) {
        if (isUuid(p.id)) {
          try {
            await addToCartMutation({ productId: p.id, quantity: 1 }).unwrap();
          } catch (err) {
            console.error("Failed to move wishlist item to server cart:", err);
          }
        }
      }
    }
  };

  const { data: serverProducts } = useGetProductsQuery({ limit: 20 });
  const allProducts = serverProducts?.data || [];

  // Recommendations for empty state
  const trendingRecommendations = useMemo(() => {
    const featured = allProducts.filter((p) => p.isFeatured || p.isFlashDeal);
    return (featured.length > 0 ? featured : allProducts).slice(0, 5);
  }, [allProducts]);

  const isWishlistDataLoading =
    !mounted ||
    !hasHydrated ||
    (isCustomer && (isServerWishlistLoading || (isServerWishlistFetching && items.length === 0)));

  if (isWishlistDataLoading || (mounted && isAdmin)) {
    return (
      <div className="container py-8 sm:py-12 space-y-8 animate-pulse">
        {/* Header Skeleton (Eyebrow + Title + Right-Aligned Controls) */}
        <div className="flex items-end justify-between gap-3 sm:gap-4 pb-4 md:pb-6 border-b border-border/60">
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="h-3 w-28 bg-amber-500/20 rounded" />
            <div className="h-7 sm:h-9 w-48 sm:w-64 bg-muted/70 rounded-xl" />
            <div className="h-3.5 w-72 sm:w-96 max-w-full bg-muted/50 rounded" />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:block h-9 w-20 bg-muted/60 rounded-xl" />
            <div className="h-9 w-28 sm:w-32 bg-amber-500/20 rounded-full" />
          </div>
        </div>

        {/* Wishlist Items Grid Skeleton (matches default WishlistCardGrid) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3.5 sm:gap-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={`wishlist-skeleton-${i}`}
              className="flex flex-col rounded-2xl sm:rounded-3xl bg-card storefront-surface overflow-hidden"
            >
              <div className="aspect-square w-full bg-muted/50" />
              <div className="p-3.5 space-y-2.5">
                <div className="h-3 w-16 rounded bg-muted/60" />
                <div className="h-4 w-full rounded bg-muted/70" />
                <div className="h-3.5 w-2/3 rounded bg-muted/50" />
                <div className="pt-2 flex items-center justify-between gap-2">
                  <div className="h-5 w-20 rounded bg-muted/80" />
                  <div className="h-8 w-8 rounded-xl bg-amber-500/20" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ── EMPTY STATE ──
  if (items.length === 0) {
    return (
      <LazyMotion features={domAnimation}>
        <WishlistEmptyState
          trendingRecommendations={trendingRecommendations}
          fadeUpAnim={fadeUpAnim}
        />
      </LazyMotion>
    );
  }

  // ── POPULATED STATE ──
  return (
    <LazyMotion features={domAnimation}>
      <div className="container pt-6 sm:pt-8 space-y-10 sm:space-y-14">
        <div className="space-y-6">
        {/* ── 1. Top Header Card ── */}
        <WishlistHeader
          itemCount={items.length}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onClearWishlist={handleClearWishlist}
          inStockCount={inStockCount}
          allMoved={allMoved}
          onMoveAllToCart={handleMoveAllToCart}
        />

        {/* ── 2. Wishlist Product Cards Grid / List View ── */}
        {viewMode === "grid" ? (
          <WishlistCardGrid
            items={displayedItems}
            addedIds={addedIds}
            onRemoveItem={handleRemoveWishlistItem}
            onMoveToCart={handleMoveToCart}
          />
        ) : (
          <WishlistListRow
            items={displayedItems}
            addedIds={addedIds}
            quantities={quantities}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveWishlistItem}
            onAddToCartWithQty={handleAddToCartWithQty}
          />
        )}

        {/* ── Infinite Scroll Trigger Indicator (shown when > 10 items) ── */}
        {isInfiniteScrollActive && (
          <div ref={loadMoreTriggerRef} className="pt-4 pb-2 flex justify-center">
            {hasMore ? (
              <div className="inline-flex items-center gap-2.5 rounded-full bg-card border border-border px-5 py-2.5 text-xs font-semibold text-muted-foreground tabular-nums">
                <Loader2 className="h-4 w-4 animate-spin text-amber-700 dark:text-amber-400" />
                <span>Loading more saved items... ({displayedItems.length} of {items.length})</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 text-xs text-muted-foreground font-medium py-2 tabular-nums">
                <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                <span>All {items.length} saved wishlist items loaded</span>
              </div>
            )}
          </div>
        )}

        {/* ── BD Authenticity & Logistics Guarantees ── */}
        </div>

        <section>
          <TrustGuaranteeCards />
        </section>

        {/* ── Dhaka Support & Customer Hotline ── */}
        <section>
          <SupportAndHelpstrip />
        </section>
      </div>
    </LazyMotion>
  );
}
