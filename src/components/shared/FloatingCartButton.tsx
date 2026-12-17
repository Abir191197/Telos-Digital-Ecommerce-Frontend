"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";
import { ROUTES } from "@/constants";
import { useMounted } from "@/hooks";
import { cn } from "@/lib/utils";
import { useAuthStore, useCartStore } from "@/stores";

interface Position {
  x: number;
  y: number;
}

const STORAGE_KEY = "telos-floating-cart-pos";
const BUTTON_MIN_SIZE_PX = 48;
const DRAG_THRESHOLD_PX = 6;
const EDGE_MARGIN_PX = 12;
const FALLBACK_TOP_SAFE_MARGIN_PX = 96;

function getSafeVerticalBounds(): { minY: number; maxBottom: number } {
  if (typeof window === "undefined") {
    return { minY: FALLBACK_TOP_SAFE_MARGIN_PX, maxBottom: 800 };
  }

  const viewportHeight = window.visualViewport?.height ?? window.innerHeight;

  let minY = FALLBACK_TOP_SAFE_MARGIN_PX;
  const header = document.querySelector("header");
  if (header) {
    const headerRect = header.getBoundingClientRect();
    if (headerRect.height > 0) {
      minY = Math.max(EDGE_MARGIN_PX, Math.ceil(headerRect.bottom) + EDGE_MARGIN_PX);
    }
  }

  let maxBottom = viewportHeight - EDGE_MARGIN_PX;
  const bottomNav = document.querySelector('nav[aria-label="Mobile Bottom Navigation"]');
  if (bottomNav) {
    const navRect = bottomNav.getBoundingClientRect();
    if (navRect.height > 0 && navRect.top < viewportHeight) {
      maxBottom = Math.min(maxBottom, Math.floor(navRect.top) - EDGE_MARGIN_PX);
    }
  }

  return { minY, maxBottom };
}

function formatCartCount(count: number): string {
  if (count >= 1000) return "999+";
  return String(count);
}

function isDeservingCartRoute(pathname: string | null): boolean {
  if (!pathname) return false;
  if (
    pathname === ROUTES.HOME ||
    pathname === ROUTES.FLASH_DEALS ||
    pathname === ROUTES.DEALS ||
    pathname === "/flash" ||
    pathname === ROUTES.WISHLIST
  ) {
    return true;
  }
  return (
    pathname === ROUTES.PRODUCTS ||
    pathname.startsWith(`${ROUTES.PRODUCTS}/`) ||
    pathname === ROUTES.CATEGORIES ||
    pathname.startsWith(`${ROUTES.CATEGORIES}/`) ||
    pathname === ROUTES.BRANDS ||
    pathname.startsWith(`${ROUTES.BRANDS}/`)
  );
}

function clampPosition(
  x: number,
  y: number,
  width = BUTTON_MIN_SIZE_PX,
  height = BUTTON_MIN_SIZE_PX
): Position {
  if (typeof window === "undefined") return { x, y };
  const viewportWidth = window.visualViewport?.width ?? window.innerWidth;
  const { minY, maxBottom } = getSafeVerticalBounds();
  const maxX = Math.max(EDGE_MARGIN_PX, viewportWidth - width - EDGE_MARGIN_PX);
  const maxY = Math.max(minY, maxBottom - height);

  return {
    x: Math.min(Math.max(x, EDGE_MARGIN_PX), maxX),
    y: Math.min(Math.max(y, minY), maxY),
  };
}

export function FloatingCartButton() {
  const pathname = usePathname();
  const mounted = useMounted();
  const user = useAuthStore((state) => state.user);
  const cartCount = useCartStore((state) => state.getItemCount());
  const isCartOpen = useCartStore((state) => state.isOpen);
  const openCart = useCartStore((state) => state.openCart);

  const [position, setPosition] = useState<Position | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const buttonRef = useRef<HTMLButtonElement>(null);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    width: number;
    height: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
    width: BUTTON_MIN_SIZE_PX,
    height: BUTTON_MIN_SIZE_PX,
    moved: false,
  });

  const getButtonSize = useCallback(() => {
    const rect = buttonRef.current?.getBoundingClientRect();
    return {
      width: rect?.width || BUTTON_MIN_SIZE_PX,
      height: rect?.height || BUTTON_MIN_SIZE_PX,
    };
  }, []);

  // Restore saved drag position per session
  useEffect(() => {
    if (!mounted) return;
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<Position>;
        if (typeof parsed.x === "number" && typeof parsed.y === "number") {
          const { width, height } = getButtonSize();
          setPosition(clampPosition(parsed.x, parsed.y, width, height));
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, [mounted, getButtonSize]);

  // Re-clamp custom position on viewport resize, header/nav layout shift, or content width change
  const hasCustomPosition = position !== null;
  useEffect(() => {
    if (!hasCustomPosition) return;
    const reclamp = () => {
      const { width, height } = getButtonSize();
      setPosition((prev) => {
        if (!prev) return null;
        const next = clampPosition(prev.x, prev.y, width, height);
        return next.x === prev.x && next.y === prev.y ? prev : next;
      });
    };
    reclamp();
    window.addEventListener("resize", reclamp, { passive: true });
    window.addEventListener("scroll", reclamp, { passive: true });
    window.visualViewport?.addEventListener("resize", reclamp);
    return () => {
      window.removeEventListener("resize", reclamp);
      window.removeEventListener("scroll", reclamp);
      window.visualViewport?.removeEventListener("resize", reclamp);
    };
  }, [hasCustomPosition, cartCount, pathname, getButtonSize]);

  const stopDragging = useCallback((latestPos?: Position) => {
    dragStateRef.current.active = false;
    setIsDragging(false);
    if (latestPos) {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(latestPos));
      } catch {
        // Ignore storage write errors
      }
    }
  }, []);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag.active || e.pointerId !== drag.pointerId) return;

      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      if (!drag.moved && Math.hypot(dx, dy) > DRAG_THRESHOLD_PX) {
        drag.moved = true;
        setIsDragging(true);
      }

      if (drag.moved) {
        setPosition(
          clampPosition(
            drag.originX + dx,
            drag.originY + dy,
            drag.width,
            drag.height
          )
        );
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      const drag = dragStateRef.current;
      if (!drag.active || e.pointerId !== drag.pointerId) return;

      let finalPos: Position | undefined;
      if (drag.moved) {
        const dx = e.clientX - drag.startX;
        const dy = e.clientY - drag.startY;
        finalPos = clampPosition(
          drag.originX + dx,
          drag.originY + dy,
          drag.width,
          drag.height
        );
        setPosition(finalPos);
      }
      stopDragging(finalPos);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, [stopDragging]);

  const isVisible =
    mounted &&
    user?.role !== "admin" &&
    !isCartOpen &&
    isDeservingCartRoute(pathname);

  if (!isVisible) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;

    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: rect.left,
      originY: rect.top,
      width: rect.width,
      height: rect.height,
      moved: false,
    };
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
      dragStateRef.current.moved = false;
      return;
    }
    openCart();
  };

  const displayCount = formatCartCount(cartCount);

  return (
    <button
      ref={buttonRef}
      type="button"
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      aria-label={`Open shopping bag (${cartCount} ${cartCount === 1 ? "item" : "items"}). Drag to reposition.`}
      title="Open Bag (Drag to move)"
      style={position ? { left: position.x, top: position.y } : undefined}
      className={cn(
        "group fixed z-40 flex h-12 min-w-12 px-2 flex-col items-center justify-center gap-0.5 rounded-2xl border-0 touch-none select-none",
        !position && "top-1/2 -translate-y-1/2 right-3 md:right-5",
        // Pure transparent frosted glass (no border, no gradient)
        "bg-white/25 dark:bg-zinc-900/25 backdrop-blur-xl backdrop-saturate-150",
        "shadow-[inset_0_1px_1px_rgba(255,255,255,0.65),0_10px_28px_-6px_rgba(15,23,42,0.16)]",
        "dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.16),0_12px_32px_-6px_rgba(0,0,0,0.55)]",
        "hover:bg-white/40 dark:hover:bg-zinc-900/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/70",
        isDragging
          ? "cursor-grabbing scale-105 transition-none shadow-[inset_0_1px_1px_rgba(255,255,255,0.75),0_18px_38px_-6px_rgba(15,23,42,0.24)]"
          : "cursor-grab active:scale-95 transition-[background-color,box-shadow,transform] duration-200 ease-out"
      )}
    >
      <ShoppingBag
        className={cn(
          "h-[18px] w-[18px] stroke-[2.2] transition-transform duration-200 group-hover:-translate-y-0.5",
          cartCount > 0
            ? "text-amber-700 dark:text-amber-400"
            : "text-zinc-900 dark:text-zinc-100"
        )}
      />

      <span
        className={cn(
          "text-[11px] font-extrabold leading-none tabular-nums whitespace-nowrap",
          cartCount > 0
            ? "text-zinc-950 dark:text-white"
            : "text-zinc-700 dark:text-zinc-300"
        )}
      >
        {displayCount}
      </span>
    </button>
  );
}
