import { useWishlistStore } from "@/stores/wishlist.store";
import { formatCartApiError, isUuid } from "./cart-helpers";

const syncedWishlistItemsForUser = new Set<string>();
let activeWishlistSyncPromise: Promise<boolean> | null = null;

/** Resets in-memory guest wishlist sync tracking on sign-out. */
export function clearGuestWishlistSyncState(): void {
  syncedWishlistItemsForUser.clear();
  activeWishlistSyncPromise = null;
}

/** Returns true when local wishlist still has guest-saved items awaiting server merge. */
export function hasUnsyncedGuestWishlistItems(userId?: string): boolean {
  if (!userId) return false;
  const { pendingSyncIds } = useWishlistStore.getState();
  return pendingSyncIds.some(
    (id) => isUuid(id) && !syncedWishlistItemsForUser.has(`${userId}:${id}`),
  );
}

/**
 * Pushes unsynced guest wishlist items into the authenticated customer's server wishlist.
 * Uses a shared in-flight promise + per-user key set to prevent duplicate POSTs.
 */
export async function syncGuestWishlistToServer(
  userId: string | undefined,
  addToWishlistFn: (payload: { productId: string }) => Promise<unknown>,
  skipProductId?: string | null,
): Promise<boolean> {
  if (!userId) return false;

  if (activeWishlistSyncPromise) {
    return activeWishlistSyncPromise;
  }

  const run = async (): Promise<boolean> => {
    const { pendingSyncIds, clearPendingSyncIds } = useWishlistStore.getState();
    const toSync = pendingSyncIds.filter(
      (id) =>
        isUuid(id) &&
        id !== skipProductId &&
        !syncedWishlistItemsForUser.has(`${userId}:${id}`),
    );

    if (toSync.length === 0) return false;

    const completedIds: string[] = [];
    for (const productId of toSync) {
      const syncKey = `${userId}:${productId}`;
      try {
        await addToWishlistFn({ productId });
        syncedWishlistItemsForUser.add(syncKey);
        completedIds.push(productId);
      } catch (err) {
        const msg = formatCartApiError(err).toLowerCase();
        // Treat "already in wishlist" / 409 as already synced
        if (msg.includes("already") || msg.includes("409")) {
          syncedWishlistItemsForUser.add(syncKey);
          completedIds.push(productId);
        } else {
          console.warn("Failed to sync guest wishlist item:", formatCartApiError(err));
        }
      }
    }

    if (completedIds.length > 0) {
      clearPendingSyncIds(completedIds);
      return true;
    }
    return false;
  };

  activeWishlistSyncPromise = run().finally(() => {
    activeWishlistSyncPromise = null;
  });

  return activeWishlistSyncPromise;
}
