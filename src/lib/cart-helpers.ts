import type { BackendCartItem } from "@/services/api/cart/cartApi";
import type { CartItem } from "@/types/cart.types";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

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
