"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartStore, useWishlistStore, useAuthStore } from "@/stores";
import { useMounted } from "@/hooks";
import { ROUTES } from "@/constants";
import { Trash2, ArrowLeft, Loader2 } from "lucide-react";

import {
  useGetMyCartQuery,
  useUpdateCartItemMutation,
  useRemoveCartItemMutation,
  useClearCartMutation,
  useAddToCartMutation,
} from "@/services/api/cart/cartApi";
import { useGetProductsQuery } from "@/services/api/products/productApi";
import {
  formatCartApiError,
  isCartItemNotFoundError,
  isUuid,
  resolveServerCartItemId,
} from "@/lib/cart-helpers";
import type { CartItem } from "@/types/cart.types";
import type { Product } from "@/types/ecommerce.types";

import {
  CartLineItemsTable,
  CartSummarySidebar,
  CartCrossSellAccessories,
  CartSavedForLaterShelf,
  CartEmptyState,
  CartSkeleton,
} from "./";

export function CartView() {
  const mounted = useMounted();
  const router = useRouter();
  const user = useAuthStore((state) => state.user);

  const {
    items,
    updateQuantity,
    removeItem,
    clearCart,
    appliedCoupon,
    couponError,
    applyCoupon,
    removeCoupon,
    getSubtotal,
    getDiscountAmount,
    getFreeShippingRemaining,
    getItemCount,
    addItem,
  } = useCartStore();

  const {
    items: wishlistItems,
    addItem: addToWishlist,
    removeItem: removeFromWishlist,
  } = useWishlistStore();

  // Backend Cart API hooks
  const { data: cartResponse, isLoading: isCartLoading } = useGetMyCartQuery(
    undefined,
    {
      skip: !user,
      refetchOnMountOrArgChange: true,
    }
  );

  const [updateCartItemMutation] = useUpdateCartItemMutation();
  const [removeCartItemMutation] = useRemoveCartItemMutation();
  const [clearCartMutation] = useClearCartMutation();
  const [addToCartMutation] = useAddToCartMutation();

  // Real catalog products for cross-sell recommendations
  const { data: productsData } = useGetProductsQuery({ limit: 6 });

  // Local state
  const [promoInput, setPromoInput] = useState("");
  const [promoSuccess, setPromoSuccess] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  // Calculations
  const subtotal = getSubtotal();
  const discount = getDiscountAmount();
  const itemCount = getItemCount();

  const estimatedShippingFee = subtotal >= 5000 ? 0 : 70;
  const estimatedTotal = Math.max(0, subtotal - discount + estimatedShippingFee);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const ok = applyCoupon(promoInput);
    if (ok) {
      setPromoSuccess(true);
      setPromoInput("");
      setTimeout(() => setPromoSuccess(false), 3000);
    }
  };

  const handleUpdateQuantity = async (id: string, qty: number) => {
    const targetItem = items.find((it) => it.id === id);
    const serverId = resolveServerCartItemId(
      targetItem,
      id,
      cartResponse?.data?.items
    );
    updateQuantity(id, qty);
    if (user && serverId) {
      try {
        await updateCartItemMutation({ id: serverId, quantity: qty }).unwrap();
      } catch (err) {
        if (!isCartItemNotFoundError(err)) {
          console.warn(
            "Failed to update cart quantity on server:",
            formatCartApiError(err)
          );
        }
      }
    }
  };

  const handleRemoveItem = async (id: string) => {
    const targetItem = items.find((it) => it.id === id);
    const serverId = resolveServerCartItemId(
      targetItem,
      id,
      cartResponse?.data?.items
    );
    removeItem(id);
    if (user && serverId) {
      try {
        await removeCartItemMutation(serverId).unwrap();
      } catch (err) {
        if (!isCartItemNotFoundError(err)) {
          console.warn(
            "Failed to remove cart item on server:",
            formatCartApiError(err)
          );
        }
      }
    }
  };

  const handleClearCart = async () => {
    clearCart();
    setShowClearConfirm(false);
    if (user) {
      try {
        await clearCartMutation().unwrap();
      } catch (err) {
        if (!isCartItemNotFoundError(err)) {
          console.warn("Failed to clear cart on server:", formatCartApiError(err));
        }
      }
    }
  };

  const handleSaveForLater = (item: CartItem) => {
    addToWishlist(item.product);
    handleRemoveItem(item.id);
  };

  const handleMoveBackToCart = async (product: Product) => {
    addItem(product, 1);
    removeFromWishlist(product.id);
    if (user && isUuid(product.id)) {
      try {
        await addToCartMutation({ productId: product.id, quantity: 1 }).unwrap();
      } catch (err) {
        console.error("Failed to add to cart on server:", err);
      }
    }
  };

  const handleAddCrossSell = async (product: Product) => {
    addItem(product, 1);
    if (user && isUuid(product.id)) {
      try {
        await addToCartMutation({ productId: product.id, quantity: 1 }).unwrap();
      } catch (err) {
        console.error("Failed to add accessory to server cart:", err);
      }
    }
  };

  // Cross-sell items from real catalog products
  const crossSellAccessories = useMemo(() => {
    const catalog = productsData?.data || [];
    return catalog
      .filter((p) => !items.some((item) => item.product.id === p.id))
      .slice(0, 3);
  }, [productsData, items]);

  useEffect(() => {
    if (!mounted) return;
    if (user?.role === "admin") {
      router.replace(ROUTES.DASHBOARD);
    }
  }, [mounted, user, router]);

  if (!mounted || user?.role === "admin") {
    return <CartSkeleton />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* ── Main Stage ── */}
      <main className="container pt-6 sm:pt-8 pb-16 space-y-6">
        {/* Page Header with Cart Summary (right-aligned action on mobile & desktop) */}
        <div className="flex items-end justify-between gap-3 sm:gap-4 pb-4 border-b border-border/60">
          <div className="min-w-0 flex-1">
            {itemCount > 0 && (
              <span className="mb-1 inline-flex items-center text-[11px] font-bold uppercase tracking-wider leading-none text-amber-700 dark:text-amber-400 tabular-nums">
                {itemCount} {itemCount === 1 ? "Item" : "Items"} in Bag
              </span>
            )}
            <h1 className="text-xl sm:text-3xl font-extrabold tracking-tight text-foreground leading-tight">
              Shopping Bag
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-snug line-clamp-2">
              Review line items, adjust quantities, preview delivery fees, or save items for later before moving to checkout.
            </p>
          </div>

          {items.length > 0 && (
            <div className="flex items-center gap-2 shrink-0">
              {showClearConfirm ? (
                <div className="inline-flex items-center gap-2 rounded-xl bg-destructive/10 px-3 py-1.5 animate-in fade-in duration-200">
                  <span className="hidden sm:inline text-xs font-bold text-destructive">Delete all?</span>
                  <button
                    type="button"
                    onClick={handleClearCart}
                    className="rounded-lg bg-destructive px-2.5 py-1.5 text-xs font-semibold text-destructive-foreground hover:bg-destructive/90 transition-colors cursor-pointer"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowClearConfirm(false)}
                    className="rounded-lg px-2 py-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowClearConfirm(true)}
                  className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-full border-0 bg-destructive/10 hover:bg-destructive/15 text-destructive px-3 sm:px-3.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Trash2 className="h-3.5 w-3.5 shrink-0" />
                  <span>Delete All</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* ── Empty State / Loading State ── */}
        {isCartLoading && items.length === 0 ? (
          <CartSkeleton />
        ) : items.length === 0 ? (
          <CartEmptyState wishlistCount={wishlistItems.length} />
        ) : (
          /* ── Content Stage (Line Items + Summary) ── */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Line Items + Perks + Saved Shelf (8 cols) */}
            <div className="lg:col-span-8 space-y-6">


              {/* 2. Primary Line Items Table */}
              <CartLineItemsTable
                items={items}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onSaveForLater={handleSaveForLater}
              />

              {/* 3. Navigation link bar */}
              <div className="pt-1">
                <Link
                  href={ROUTES.PRODUCTS}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-muted-foreground hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Continue Shopping</span>
                </Link>
              </div>

              {/* 4. Frequently Paired Tech Accessories */}
              <CartCrossSellAccessories
                products={crossSellAccessories}
                onAddToCart={handleAddCrossSell}
              />

              {/* 5. Saved for Later Shelf */}
              <CartSavedForLaterShelf
                wishlistItems={wishlistItems}
                onMoveBackToCart={handleMoveBackToCart}
                onRemoveFromWishlist={removeFromWishlist}
              />
            </div>

            {/* Right Column: Order Summary & Estimate (4 cols, sticky) */}
            <CartSummarySidebar
              itemCount={itemCount}
              subtotal={subtotal}
              discount={discount}
              estimatedShippingFee={estimatedShippingFee}
              estimatedTotal={estimatedTotal}
              promoInput={promoInput}
              onPromoInputChange={setPromoInput}
              appliedCoupon={appliedCoupon}
              couponError={couponError}
              promoSuccess={promoSuccess}
              onApplyPromo={handleApplyPromo}
              onRemoveCoupon={removeCoupon}
            />
          </div>
        )}
      </main>
    </div>
  );
}
