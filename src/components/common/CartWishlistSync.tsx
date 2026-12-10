"use client";

import { useAddToCartMutation, useGetMyCartQuery } from "@/services/api/cart/cartApi";
import {
  useAddToWishlistMutation,
  useGetMyWishlistQuery,
} from "@/services/api/wishlist/wishlistApi";
import {
  clearGuestSyncState,
  hasUnsyncedGuestItems,
  syncGuestCartToServer,
} from "@/lib/cart-helpers";
import {
  clearGuestWishlistSyncState,
  hasUnsyncedGuestWishlistItems,
  syncGuestWishlistToServer,
} from "@/lib/wishlist-helpers";
import { useAuthStore } from "@/stores/auth.store";
import { useCartStore } from "@/stores/cart.store";
import { useWishlistStore } from "@/stores/wishlist.store";
import type { CartItem } from "@/types/cart.types";
import type { Product, ProductVariant } from "@/types/ecommerce.types";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function CartWishlistSync() {
  const pathname = usePathname();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const user = useAuthStore((state) => state.user);

  // Never run personal cart/wishlist sync on admin dashboard or for admin roles
  const isCustomerSession =
    isAuthenticated &&
    user?.role !== "admin" &&
    !pathname?.startsWith("/dashboard");

  const { data: cartResponse, refetch: refetchCart } = useGetMyCartQuery(undefined, {
    skip: !isCustomerSession,
    refetchOnMountOrArgChange: true,
  });

  const [addToCartMutation] = useAddToCartMutation();
  const [addToWishlistMutation] = useAddToWishlistMutation();

  const { data: wishlistResponse, refetch: refetchWishlist } = useGetMyWishlistQuery(undefined, {
    skip: !isCustomerSession,
    refetchOnMountOrArgChange: true,
  });

  useEffect(() => {
    if (!isAuthenticated) {
      clearGuestSyncState();
      clearGuestWishlistSyncState();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (!isCustomerSession || !user?.id) return;
    if (!hasUnsyncedGuestItems(user.id)) return;

    let cancelled = false;
    syncGuestCartToServer(user.id, (payload) =>
      addToCartMutation(payload).unwrap(),
    ).then((synced) => {
      if (!cancelled && synced) {
        refetchCart();
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isCustomerSession, user?.id, addToCartMutation, refetchCart]);

  // Note: auth.store logout() handles clearing cart & wishlist on sign out.
  // Do NOT wipe them synchronously here before auth store hydrates from localStorage on refresh!

  useEffect(() => {
    if (isCustomerSession && cartResponse?.data?.items) {
      // Wait for any local guest items to finish merging into server cart before hydrating
      if (hasUnsyncedGuestItems(user?.id)) {
        return;
      }
      const serverItems: CartItem[] = cartResponse.data.items.map((it) => {
        const productThumbnail =
          it.product.thumbnail ||
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80";

        const product: Product = {
          ...it.product,
          thumbnail: productThumbnail,
          description: (it.product as any).description || "",
          category: (it.product.category?.name || "General") as any,
          brand: (it.product.brand?.name || "Standard") as any,
          images: productThumbnail ? [productThumbnail] : [],
          tags: [],
          isFeatured: false,
          isNew: false,
          rating: (it.product as any).rating || 5,
          reviewCount: (it.product as any).reviewCount || 0,
          status: (it.product.stockStatus || "IN_STOCK") as any,
          createdAt: it.createdAt,
          updatedAt: it.updatedAt,
        } as unknown as Product;

        const variant: ProductVariant | undefined = it.variant
          ? ({
              id: it.variant.id,
              name:
                [it.variant.color, it.variant.size]
                  .filter(Boolean)
                  .join(" / ") || "Variant",
              sku: it.variant.sku,
              price: it.variant.price ?? it.product.price,
              stock: it.variant.stock,
              color: it.variant.color || undefined,
              size: it.variant.size || undefined,
              image: it.variant.image || undefined,
              inStock: (it.variant.stock ?? 0) > 0,
            } as unknown as ProductVariant)
          : undefined;

        return {
          id: it.id,
          serverItemId: it.id,
          product,
          variant,
          quantity: it.quantity,
          unitPrice: it.unitPrice,
          subtotal: it.subtotal,
          addedAt: it.createdAt,
        };
      });

      useCartStore.getState().setServerItems(serverItems);
    }
  }, [isCustomerSession, cartResponse, user?.id]);

  useEffect(() => {
    if (!isCustomerSession || !user?.id) return;
    if (!hasUnsyncedGuestWishlistItems(user.id)) return;

    let cancelled = false;
    syncGuestWishlistToServer(user.id, (payload) =>
      addToWishlistMutation(payload).unwrap(),
    ).then((synced) => {
      if (!cancelled && synced) {
        refetchWishlist();
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isCustomerSession, user?.id, addToWishlistMutation, refetchWishlist]);

  useEffect(() => {
    if (isCustomerSession && wishlistResponse?.data?.items) {
      // Wait for local guest wishlist items to finish merging before hydrating server list
      if (hasUnsyncedGuestWishlistItems(user?.id)) {
        return;
      }
      const serverProducts: Product[] = wishlistResponse.data.items.map(
        (it) => {
          const itemStock = Number(it.product.stock) || 0;
          return {
            ...it.product,
            stock: itemStock,
            inStock: itemStock > 0 || it.product.stockStatus === "IN_STOCK",
            description: (it.product as any).description || "",
            category: (it.product.category?.name || "General") as any,
            brand: (it.product.brand?.name || "Standard") as any,
            images: it.product.thumbnail ? [it.product.thumbnail] : [],
            tags: [],
            isFeatured: false,
            isNew: false,
            rating: it.product.rating || 5,
            reviewCount: it.product.reviewCount || 0,
            status: (it.product.stockStatus || "IN_STOCK") as any,
            createdAt: it.createdAt,
            updatedAt: it.updatedAt,
          };
        }
      ) as unknown as Product[];

      useWishlistStore.getState().setServerItems(serverProducts);
    }
  }, [isCustomerSession, wishlistResponse, user?.id]);

  return null;
}
