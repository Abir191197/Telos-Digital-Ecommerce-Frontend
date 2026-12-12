"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

/**
 * Official locally hosted brand logos (never expire like presigned R2 URLs,
 * zero network waterfall, crisp vector scaling).
 */
export const LOCAL_BRAND_LOGOS: Record<string, string> = {
  anker: "/logos/anker.png",
  apple: "/logos/apple.svg",
  asus: "/logos/asus.svg",
  dell: "/logos/dell.svg",
  google: "/logos/google.svg",
  huawei: "/logos/huawei.svg",
  lenovo: "/logos/lenovo.svg",
  oneplus: "/logos/oneplus.svg",
  oppo: "/logos/oppo.svg",
  samsung: "/logos/samsung.svg",
  sony: "/logos/sony.svg",
  vivo: "/logos/vivo.svg",
  xiaomi: "/logos/xiaomi.svg",
};

/**
 * Monochrome dark or deep-navy logos that switch cleanly to white in Dark Mode
 * per each brand's official dark-surface guidelines.
 */
const DARK_MODE_INVERT_SLUGS = new Set(["apple", "asus", "sony", "samsung"]);

interface BrandLogoDisplayProps {
  name: string;
  slug?: string | null;
  image?: string | null;
  className?: string;
  /** Set true when rendering on a permanently dark surface (e.g. #18181b graphite cards)
   *  so dark monochrome marks invert to crisp white even in Light Mode. */
  onDarkSurface?: boolean;
}

export function BrandLogoDisplay({
  name,
  slug,
  image,
  className = "h-9 sm:h-10 max-w-[120px]",
  onDarkSurface = false,
}: BrandLogoDisplayProps) {
  const [primaryError, setPrimaryError] = useState(false);
  const [fallbackError, setFallbackError] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<number | null>(null);

  React.useEffect(() => {
    setPrimaryError(false);
    setFallbackError(false);
    setAspectRatio(null);
  }, [image, name, slug]);

  const normalizedKey =
    slug?.trim().toLowerCase() || name?.trim().toLowerCase() || "";
  const nameKey = name?.trim().toLowerCase() || "";
  const localLogo =
    LOCAL_BRAND_LOGOS[normalizedKey] || LOCAL_BRAND_LOGOS[nameKey];

  // Prefer verified local official logo over expiring presigned R2 URLs;
  // fall back to uploaded DB image for any newly added custom brands.
  const primarySrc = localLogo || image || null;
  const secondarySrc = localLogo && image ? image : null;
  const activeSrc = !primaryError
    ? primarySrc
    : !fallbackError
      ? secondarySrc
      : null;

  const usesDarkInvert =
    Boolean(localLogo) &&
    !primaryError &&
    (DARK_MODE_INVERT_SLUGS.has(normalizedKey) ||
      DARK_MODE_INVERT_SLUGS.has(nameKey));

  const darkFilterClass = usesDarkInvert
    ? onDarkSurface
      ? "brightness-0 invert"
      : "dark:brightness-0 dark:invert"
    : normalizedKey === "oppo" || nameKey === "oppo"
      ? onDarkSurface
        ? "brightness-125"
        : "dark:brightness-125"
      : "";

  // Dynamic optical scale factor based on natural aspect ratio:
  // - Wide wordmarks (AR > 2.2 like SONY, SAMSUNG, ASUS, LENOVO, OPPO, VIVO, ANKER)
  // - Square / compact marks (AR < 1.25 like Apple, Xiaomi, OnePlus, Google, Dell, Huawei)
  const dynamicScaleClass = React.useMemo(() => {
    if (!aspectRatio) return "scale-100";
    if (aspectRatio > 2.2) return "scale-105";
    if (aspectRatio < 1.25) return "scale-[0.84]";
    if (aspectRatio < 1.5) return "scale-[0.92]";
    return "scale-100";
  }, [aspectRatio]);

  if (activeSrc) {
    const isRemote =
      activeSrc.startsWith("http://") || activeSrc.startsWith("https://");
    const isSvg = activeSrc.toLowerCase().endsWith(".svg");

    return (
      <div
        className={`relative w-full flex items-center justify-center overflow-hidden transition-transform duration-300 ${dynamicScaleClass} ${className}`}
      >
        <Image
          src={activeSrc}
          alt={name}
          fill
          sizes="(max-width: 768px) 120px, 160px"
          unoptimized={isRemote || isSvg}
          className={`object-contain object-center p-0.5 ${darkFilterClass}`}
          onLoad={(e) => {
            const target = e.currentTarget;
            if (target.naturalWidth && target.naturalHeight) {
              setAspectRatio(target.naturalWidth / target.naturalHeight);
            }
          }}
          onError={() => {
            if (!primaryError) {
              setPrimaryError(true);
            } else {
              setFallbackError(true);
            }
          }}
        />
      </div>
    );
  }

  // Monogram initial or photo icon fallback (for unknown brands without an uploaded image)
  if (name?.trim()) {
    return (
      <span className="text-xl sm:text-2xl font-black text-foreground/80 tracking-wider">
        {name.charAt(0).toUpperCase()}
      </span>
    );
  }

  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted/60 text-muted-foreground/50 border border-border/40">
      <ImageIcon className="h-5 w-5" />
    </div>
  );
}
