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
