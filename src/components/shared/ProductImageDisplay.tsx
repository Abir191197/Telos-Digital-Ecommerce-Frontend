"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";
import {
  cn,
  getGalleryImageList,
  getSafeImageSrc,
  isRemoteImageSrc,
} from "@/lib/utils";

interface ProductImageDisplayProps {
  src?: string | null;
  hoverSrc?: string | null;
  images?: readonly (string | null | undefined)[] | null;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  containerClassName?: string;
  fallbackIconSize?: number;
}

export function ProductImageDisplay({
  src,
  hoverSrc,
  images,
  alt,
  fill = true,
  width,
  height,
  sizes = "(max-width: 768px) 100vw, 350px",
  priority = false,
  className = "object-cover",
  containerClassName,
  fallbackIconSize = 24,
}: ProductImageDisplayProps) {
  const safeSrc = getSafeImageSrc(src);
  const safeHoverSrc = getSafeImageSrc(hoverSrc);

  const rawGallery = useMemo(() => {
    const merged = safeHoverSrc ? [safeHoverSrc, ...(images ?? [])] : images;
    return getGalleryImageList(safeSrc, merged);
  }, [safeSrc, safeHoverSrc, images]);

  const [hasPrimaryError, setHasPrimaryError] = useState(false);
  const [failedUrls, setFailedUrls] = useState<string[]>([]);
  const [loadedUrls, setLoadedUrls] = useState<string[]>([]);
  const [hasHoveredOnce, setHasHoveredOnce] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);

  // Reset image states when primary src or gallery list changes
  const gallerySignature = rawGallery.join("|");
  useEffect(() => {
    setHasPrimaryError(false);
    setFailedUrls([]);
    setLoadedUrls([]);
    setActiveIndex(0);
    setHasHoveredOnce(false);
    setIsHovered(false);
  }, [safeSrc, gallerySignature]);

  const validImages = useMemo(
    () => rawGallery.filter((url) => !failedUrls.includes(url)),
    [rawGallery, failedUrls]
  );

  const canCycle = Boolean(fill && validImages.length > 1);

  // Attach hover listeners to enclosing card (.group) or image wrapper
  useEffect(() => {
    if (!canCycle) return;
    const el = containerRef.current;
    if (!el) return;
    const hoverTarget = el.closest(".group") ?? el;

    const handleEnter = () => {
      setHasHoveredOnce(true);
      setIsHovered(true);
    };
    const handleLeave = () => {
      setIsHovered(false);
      setActiveIndex(0);
    };

    hoverTarget.addEventListener("mouseenter", handleEnter);
    hoverTarget.addEventListener("mouseleave", handleLeave);

    if (hoverTarget.matches(":hover")) {
      handleEnter();
    }

    return () => {
      hoverTarget.removeEventListener("mouseenter", handleEnter);
      hoverTarget.removeEventListener("mouseleave", handleLeave);
    };
  }, [canCycle]);

  // Gentle continuous cycling through all gallery angles while hovered
  useEffect(() => {
    if (!isHovered || validImages.length < 2) return;

    let stepTimer: ReturnType<typeof setTimeout>;
    const scheduleNext = (delayMs: number) => {
      stepTimer = setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % validImages.length);
        scheduleNext(1400);
      }, delayMs);
    };

    scheduleNext(300);
    return () => clearTimeout(stepTimer);
  }, [isHovered, validImages.length]);

  if (!safeSrc || hasPrimaryError) {
    return (
      <div
        className={cn(
          "w-full h-full flex flex-col items-center justify-center bg-muted/40 text-muted-foreground select-none p-2",
          containerClassName
        )}
        title={`Image unavailable for ${alt}`}
      >
        <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground/50 border border-border/40">
          <ImageIcon style={{ width: fallbackIconSize, height: fallbackIconSize }} />
        </div>
      </div>
    );
  }

  if (!canCycle) {
    return (
      <Image
        src={safeSrc}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        sizes={fill ? sizes : undefined}
        priority={priority}
        unoptimized={isRemoteImageSrc(safeSrc)}
        className={className}
        onError={() => setHasPrimaryError(true)}
      />
    );
  }

  const clampedIndex = activeIndex < validImages.length ? activeIndex : 0;
  const targetUrl = validImages[clampedIndex];
  const effectiveIndex =
    clampedIndex === 0 || loadedUrls.includes(targetUrl) ? clampedIndex : 0;

  const imagesToRender = hasHoveredOnce ? validImages : [validImages[0]];

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {imagesToRender.map((url, idx) => {
        const isPrimary = idx === 0;
        const isVisible = idx === effectiveIndex;

        return (
          <Image
            key={url}
            src={url}
            alt={isPrimary ? alt : ""}
            aria-hidden={!isPrimary || undefined}
            fill
            sizes={sizes}
            priority={isPrimary ? priority : false}
            unoptimized={isRemoteImageSrc(url)}
            className={cn(
              className,
              "transition-all duration-500 ease-out",
              !isPrimary && "pointer-events-none",
              isVisible ? "opacity-100" : "opacity-0"
            )}
            onLoad={() => {
              if (!isPrimary) {
                setLoadedUrls((prev) =>
                  prev.includes(url) ? prev : [...prev, url]
                );
              }
            }}
            onError={() => {
              if (isPrimary) {
                setHasPrimaryError(true);
              } else {
                setFailedUrls((prev) =>
                  prev.includes(url) ? prev : [...prev, url]
                );
              }
            }}
          />
        );
      })}
    </div>
  );
}
