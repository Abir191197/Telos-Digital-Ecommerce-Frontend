import type { BackendCartItem } from "@/services/api/cart/cartApi";
import { useCartStore } from "@/stores/cart.store";
import type { CartItem } from "@/types/cart.types";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const syncedGuestItemsForUser = new Set<string>();
let activeGuestSyncPromise: Promise<boolean> | null = null;

/** Returns true when id is a valid backend UUID. */
export function isUuid(id?: string): boolean {
  return Boolean(id && UUID_REGEX.test(id));
}

/** Resets in-memory guest cart sync tracking on sign-out. */
export function clearGuestSyncState(): void {
  syncedGuestItemsForUser.clear();
  activeGuestSyncPromise = null;
}

/** Returns true when local Zustand cart still holds guest items awaiting server merge. */
export function hasUnsyncedGuestItems(userId?: string): boolean {
  if (!userId) return false;
  const items = useCartStore.getState().items;
  return items.some(
    (item) =>
      !item.serverItemId &&
      isUuid(item.product.id) &&
      !syncedGuestItemsForUser.has(`${userId}:${item.id}`),
  );
}

/**
 * Pushes unsynced local guest cart items into the authenticated customer's server cart.
 * Uses a shared in-flight promise + per-user key set to prevent duplicate POSTs.
 */
export async function syncGuestCartToServer(
  userId: string | undefined,
  addToCartFn: (payload: {
    productId: string;
    quantity: number;
    variantId?: string;
  }) => Promise<unknown>,
  skipItem?: { productId?: string; variantId?: string },
): Promise<boolean> {
  if (!userId) return false;

  if (activeGuestSyncPromise) {
    return activeGuestSyncPromise;
  }

  const run = async (): Promise<boolean> => {
    const items = useCartStore.getState().items;
    const guestItems = items.filter((item) => {
      if (item.serverItemId || !isUuid(item.product.id)) return false;
      if (syncedGuestItemsForUser.has(`${userId}:${item.id}`)) return false;
      if (
        skipItem?.productId &&
        item.product.id === skipItem.productId &&
        (item.variant?.id ?? undefined) === (skipItem.variantId || undefined)
      ) {
        return false;
      }
      return true;
    });

    if (guestItems.length === 0) return false;

    let syncedAny = false;
    for (const item of guestItems) {
      const syncKey = `${userId}:${item.id}`;
      try {
        await addToCartFn({
          productId: item.product.id,
          quantity: item.quantity,
          variantId: item.variant?.id || undefined,
        });
        syncedGuestItemsForUser.add(syncKey);
        syncedAny = true;
      } catch (err) {
        console.warn("Failed to sync guest cart item:", formatCartApiError(err));
      }
    }
    return syncedAny;
  };

  activeGuestSyncPromise = run().finally(() => {
    activeGuestSyncPromise = null;
  });

  return activeGuestSyncPromise;
}

/**
 * Resolves the backend cart row UUID for a local CartItem, avoiding invalid
 * synthetic client IDs (`productId-variantId`) or unsynced local-only IDs.
 */
export function resolveServerCartItemId(
  item: CartItem | undefined,
  fallbackId: string,
  serverItems?: BackendCartItem[]
): string | null {
  if (item?.serverItemId && UUID_REGEX.test(item.serverItemId)) {
    return item.serverItemId;
  }

  if (serverItems && serverItems.length > 0) {
    const matched = serverItems.find(
      (srv) =>
        srv.id === fallbackId ||
        (item &&
          srv.productId === item.product.id &&
          (srv.variantId ?? undefined) === (item.variant?.id ?? undefined))
    );
    return matched?.id ?? null;
  }

  if (!item && UUID_REGEX.test(fallbackId)) {
    return fallbackId;
  }

  return null;
}

/**
 * Returns true when an RTK Query / fetch error represents a 404 Not Found.
 */
export function isCartItemNotFoundError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const record = err as { status?: unknown; originalStatus?: unknown };
  return record.status === 404 || record.originalStatus === 404;
}

/**
 * Formats an RTK Query error or Error instance into a readable string.
 */
export function formatCartApiError(err: unknown): string {
  if (!err) return "Unknown error";
  if (err instanceof Error) return err.message || err.name;
  if (typeof err === "object") {
    const record = err as {
      status?: unknown;
      error?: unknown;
      message?: unknown;
      data?: { message?: unknown };
    };
    const msg =
      record.data?.message ||
      record.error ||
      record.message ||
      (record.status ? `HTTP ${String(record.status)}` : null);
    if (msg) return String(msg);
  }
  return String(err);
}
