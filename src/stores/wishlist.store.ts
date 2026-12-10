// ── Wishlist Store (Zustand + Persist) ──────────────────────
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types/ecommerce.types";

interface WishlistState {
  items: Product[];
  pendingSyncIds: string[];
  _hasHydrated: boolean;
}

interface WishlistActions {
  addItem: (product: Product, trackGuestSync?: boolean) => void;
  removeItem: (productId: string) => void;
  toggleItem: (product: Product, trackGuestSync?: boolean) => boolean; // returns true if now added, false if removed
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
  setServerItems: (items: Product[]) => void;
  clearPendingSyncIds: (ids?: string[]) => void;
  getCount: () => number;
  setHasHydrated: (state: boolean) => void;
}

type WishlistStore = WishlistState & WishlistActions;

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      pendingSyncIds: [],
      _hasHydrated: false,

      addItem: (product, trackGuestSync = false) => {
        const currentItems = get().items;
        const alreadyInList = currentItems.some((item) => item.id === product.id);
        set((state) => ({
          items: alreadyInList ? state.items : [product, ...state.items],
          pendingSyncIds:
            trackGuestSync && !state.pendingSyncIds.includes(product.id)
              ? [...state.pendingSyncIds, product.id]
              : state.pendingSyncIds,
        }));
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
          pendingSyncIds: state.pendingSyncIds.filter((id) => id !== productId),
        }));
      },

      toggleItem: (product, trackGuestSync = false) => {
        const inWishlist = get().isInWishlist(product.id);
        if (inWishlist) {
          get().removeItem(product.id);
          return false;
        } else {
          get().addItem(product, trackGuestSync);
          return true;
        }
      },

      isInWishlist: (productId) => {
        return get().items.some((item) => item.id === productId);
      },

      clearWishlist: () => set({ items: [], pendingSyncIds: [] }),
      setServerItems: (items) => set({ items }),
      clearPendingSyncIds: (ids) => {
        if (!ids) {
          set({ pendingSyncIds: [] });
          return;
        }
        const idSet = new Set(ids);
        set((state) => ({
          pendingSyncIds: state.pendingSyncIds.filter((id) => !idSet.has(id)),
        }));
      },

      getCount: () => get().items.length,
      setHasHydrated: (hasHydrated) => set({ _hasHydrated: hasHydrated }),
    }),
    {
      name: "telos-wishlist-storage",
      partialize: (state) => ({
        items: state.items,
        pendingSyncIds: state.pendingSyncIds,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

