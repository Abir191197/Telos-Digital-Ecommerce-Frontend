"use client";

import React, { useState, useEffect } from "react";
import Image, { type ImageProps } from "next/image";
import { ImageIcon } from "lucide-react";
import { cn, getSafeImageSrc } from "@/lib/utils";

export interface AppImageProps extends Omit<ImageProps, "src" | "alt"> {
  src?: string | null;
  alt: string;
  fallbackIconSize?: number;
  fallbackIcon?: React.ReactNode;
  containerClassName?: string;
}

/**
 * Universal safe image component.
 * If src missing, empty, or fails loading (broken/error),
 * renders clean default photo icon placeholder instead of broken UI.
 */
export function AppImage({
  src,
  alt,
  fill = true,
  width,
  height,
  sizes = "(max-width: 768px) 100vw, 350px",
  priority = false,
  className = "object-cover",
  containerClassName,
  fallbackIconSize = 24,
  fallbackIcon,
  ...rest
}: AppImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  const safeSrc = getSafeImageSrc(src);

  if (!safeSrc || hasError) {
    return (
      <div
        className={cn(
          "w-full h-full flex flex-col items-center justify-center bg-muted/40 text-muted-foreground select-none p-2",
          containerClassName
        )}
        title={`Image unavailable for ${alt}`}
        aria-label={`Image unavailable for ${alt}`}
      >
        <div
          className={cn(
            "flex items-center justify-center bg-muted/60 text-muted-foreground/50",
            fallbackIconSize <= 18
              ? "h-full w-full rounded-lg"
              : "h-10 w-10 sm:h-12 sm:w-12 rounded-2xl border border-border/40"
          )}
        >
          {fallbackIcon || <ImageIcon style={{ width: fallbackIconSize, height: fallbackIconSize }} />}
        </div>
      </div>
    );
  }

  const isRemote =
    safeSrc.startsWith("http://") ||
    safeSrc.startsWith("https://") ||
    safeSrc.startsWith("data:") ||
    safeSrc.startsWith("blob:");

  return (
    <Image
      src={safeSrc}
      alt={alt}
      fill={fill}
      width={!fill ? width : undefined}
      height={!fill ? height : undefined}
      sizes={fill ? sizes : undefined}
      priority={priority}
      unoptimized={isRemote}
      className={className}
      onError={() => setHasError(true)}
      {...rest}
    />
  );
}
