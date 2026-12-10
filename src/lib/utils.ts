import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Validates and trims an image src before passing it to `next/image`,
 * preventing runtime `Failed to construct 'URL': Invalid URL` TypeErrors.
 */
export function getSafeImageSrc(src?: string | null): string | null {
  if (!src || typeof src !== "string") return null;
  const clean = src.trim();
  if (!clean || clean === "null" || clean === "undefined") return null;
  if (clean.startsWith("/") || clean.startsWith("data:") || clean.startsWith("blob:")) {
    return clean;
  }
  if (clean.startsWith("http://") || clean.startsWith("https://")) {
    try {
      const parsed = new URL(clean);
      return parsed.protocol === "http:" || parsed.protocol === "https:" ? clean : null;
    } catch {
      return null;
    }
  }
  return null;
}

function getImageIdentityKey(src: string): string {
  if (src.startsWith("http://") || src.startsWith("https://")) {
    try {
      const parsed = new URL(src);
      return `${parsed.origin}${parsed.pathname}`;
    } catch {
      return src;
    }
  }
  return src;
}

function isThumbnailDuplicate(primaryUrl: string, candidateUrl: string): boolean {
  const primaryKey = getImageIdentityKey(primaryUrl);
  const candidateKey = getImageIdentityKey(candidateUrl);
  if (primaryKey === candidateKey) return true;

  // R2 upload convention stores `gallery-1-<ts>` as a mirror of `thumb-<ts>`
  if (primaryKey.includes("/thumb-") && candidateKey.includes("/gallery-1-")) {
    return primaryKey.replace("/thumb-", "/gallery-1-") === candidateKey;
  }
  return false;
}

/**
 * Builds a deduplicated gallery array starting with `primarySrc`,
 * filtering out invalid URLs and `gallery-1` mirrors of `thumbnail`.
 */
export function getGalleryImageList(
  primarySrc?: string | null,
  images?: readonly (string | null | undefined)[] | null,
): string[] {
  const safePrimary = getSafeImageSrc(primarySrc);
  if (!safePrimary) return [];

  const result = [safePrimary];
  const seenKeys = new Set<string>([getImageIdentityKey(safePrimary)]);

  if (!images?.length) return result;

  for (const img of images) {
    const safeCandidate = getSafeImageSrc(img);
    if (!safeCandidate) continue;
    if (isThumbnailDuplicate(safePrimary, safeCandidate)) continue;
    const key = getImageIdentityKey(safeCandidate);
    if (!seenKeys.has(key)) {
      seenKeys.add(key);
      result.push(safeCandidate);
    }
  }
  return result;
}

/**
 * Returns the first distinct secondary gallery image (`images[1+]`),
 * or null when no distinct secondary image is available.
 */
export function getSecondaryImageSrc(
  primarySrc?: string | null,
  images?: readonly (string | null | undefined)[] | null,
): string | null {
  return getGalleryImageList(primarySrc, images)[1] ?? null;
}

export function isRemoteImageSrc(src: string): boolean {
  return (
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:") ||
    src.startsWith("blob:")
  );
}
