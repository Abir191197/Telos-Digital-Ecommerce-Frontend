"use client";

import React, { useState, useRef, useEffect } from "react";
import { ProductImageDisplay } from "@/components/shared";
import { m, AnimatePresence, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/ecommerce.types";

interface ProductGalleryProps {
  product: Product;
  activeImageUrl?: string;
}

export function ProductGallery({
  product,
  activeImageUrl,
}: ProductGalleryProps) {
  const rawImages =
    product.images && product.images.length > 0
      ? product.images
      : [product.thumbnail];

  // Prepend variant image if active and not already in gallery list
  const images =
    activeImageUrl && !rawImages.includes(activeImageUrl)
      ? [activeImageUrl, ...rawImages]
      : rawImages;

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);

  const selectImage = (newIndex: number, dir?: 1 | -1) => {
    if (newIndex === activeImageIndex) return;
    const determinedDir = dir ?? (newIndex > activeImageIndex ? 1 : -1);
    setSlideDirection(determinedDir);
    setActiveImageIndex(newIndex);
  };

  useEffect(() => {
    if (activeImageUrl) {
      const idx = images.findIndex((img) => img === activeImageUrl);
      if (idx !== -1 && idx !== activeImageIndex) {
        setSlideDirection(idx > activeImageIndex ? 1 : -1);
        setActiveImageIndex(idx);
      }
    }
  }, [activeImageUrl, images, activeImageIndex]);

  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);

  const handlePrevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const prevIdx = activeImageIndex > 0 ? activeImageIndex - 1 : images.length - 1;
    selectImage(prevIdx, -1);
  };

  const handleNextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const nextIdx = activeImageIndex < images.length - 1 ? activeImageIndex + 1 : 0;
    selectImage(nextIdx, 1);
  };

  const slideVariants: Variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 1,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 32 },
        opacity: { duration: 0.2 },
      },
    },
    exit: (direction: number) => ({
      x: direction > 0 ? "-100%" : "100%",
      opacity: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 32 },
        opacity: { duration: 0.2 },
      },
    }),
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.targetTouches[0].clientX;
    touchEndXRef.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartXRef.current === null || touchEndXRef.current === null) return;
    const diff = touchStartXRef.current - touchEndXRef.current;
    const minSwipeDistance = 40;
    if (diff > minSwipeDistance) {
      handleNextImage();
    } else if (diff < -minSwipeDistance) {
      handlePrevImage();
    }
    touchStartXRef.current = null;
    touchEndXRef.current = null;
  };

  const hasMultipleImages = images.length > 1;

  return (
    <div className="w-full lg:h-full">
      {/* Mobile View: Clean Swipeable Stage (4:3 to prevent excessive vertical overhead) */}
      <div
        className="block lg:hidden relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden rounded-2xl border border-border/60 bg-card/60 dark:bg-muted/20 select-none touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <AnimatePresence initial={false} custom={slideDirection}>
          <m.div
            key={activeImageIndex}
            custom={slideDirection}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            drag={hasMultipleImages ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              const threshold = 40;
              if (info.offset.x < -threshold) {
                handleNextImage();
              } else if (info.offset.x > threshold) {
                handlePrevImage();
              }
            }}
            className="absolute inset-0 h-full w-full p-2"
          >
            <ProductImageDisplay
              src={images[activeImageIndex] || product.thumbnail}
              alt={`${product.name} - slide ${activeImageIndex + 1}`}
              fill
              priority
              sizes="100vw"
              className="object-contain object-center select-none pointer-events-none"
            />
          </m.div>
        </AnimatePresence>

        {hasMultipleImages && (
          <>
            <button
              type="button"
              onClick={handlePrevImage}
              aria-label="Previous photo"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white hover:bg-black/65 transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNextImage}
              aria-label="Next photo"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white hover:bg-black/65 transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
              {images.map((_, dotIdx) => (
                <button
                  key={`mobile-dot-${dotIdx}`}
                  type="button"
                  onClick={() => selectImage(dotIdx)}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                    activeImageIndex === dotIdx
                      ? "w-5 bg-amber-500"
                      : "w-1.5 bg-white/75 hover:bg-white"
                  )}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Desktop View: Left Vertical Thumbnail Rail + Dynamic Height-Matched Main Stage */}
      <div
        className={cn(
          "hidden lg:grid gap-4 items-stretch h-full min-h-[380px]",
          hasMultipleImages ? "grid-cols-[72px_1fr]" : "grid-cols-1"
        )}
      >
        {hasMultipleImages && (
          <div className="relative h-full">
            <div className="lg:absolute lg:inset-0 flex flex-col gap-2.5 overflow-y-auto no-scrollbar">
              {images.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => selectImage(idx)}
                  className={cn(
                    "relative h-[72px] w-[72px] shrink-0 overflow-hidden rounded-xl transition-colors cursor-pointer border-2 bg-card/60 dark:bg-muted/20",
                    activeImageIndex === idx
                      ? "border-amber-500 opacity-100"
                      : "border-border/60 hover:border-border opacity-65 hover:opacity-100"
                  )}
                >
                  <ProductImageDisplay
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    fill
                    sizes="72px"
                    className="object-contain object-center p-1"
                    fallbackIconSize={18}
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Main Stage Image (dynamically matches right-column height via lg:h-full) */}
        <div className="group relative w-full h-full min-h-[380px] overflow-hidden rounded-2xl bg-card/60 dark:bg-muted/20 border border-border/60">
          <AnimatePresence initial={false} custom={slideDirection}>
            <m.div
              key={activeImageIndex}
              custom={slideDirection}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-0 h-full w-full p-4"
            >
              <ProductImageDisplay
                src={images[activeImageIndex] || product.thumbnail}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1280px) 50vw, 560px"
                className="object-contain object-center select-none"
                fallbackIconSize={48}
              />
            </m.div>
          </AnimatePresence>

          {hasMultipleImages && (
            <>
              <button
                type="button"
                onClick={handlePrevImage}
                aria-label="Previous photo"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 border border-border/60 text-foreground opacity-0 group-hover:opacity-100 hover:bg-background transition-opacity cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNextImage}
                aria-label="Next photo"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 border border-border/60 text-foreground opacity-0 group-hover:opacity-100 hover:bg-background transition-opacity cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
