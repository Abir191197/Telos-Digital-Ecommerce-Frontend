"use client";

import React, { useEffect, useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/stores";

const MIN_SCROLLABLE_PX = 360;
const MIN_SCROLL_Y_PX = 300;
const END_THRESHOLD_PX = 750;
const END_PROGRESS_RATIO = 0.85;

export function BackToTopButton() {
  const pathname = usePathname();
  const isCartOpen = useCartStore((state) => state.isOpen);
  const [isNearEnd, setIsNearEnd] = useState(false);

  const checkScrollPosition = useCallback(() => {
    const doc = document.documentElement;
    const viewportHeight = window.innerHeight;
    const docHeight = Math.max(doc.scrollHeight, document.body.scrollHeight);
    const scrollable = docHeight - viewportHeight;
    const scrollY = window.scrollY;

    if (scrollable <= MIN_SCROLLABLE_PX || scrollY <= MIN_SCROLL_Y_PX) {
      setIsNearEnd(false);
      return;
    }

    const footer = document.querySelector("footer");
    const hasVisibleFooter = Boolean(
      footer && footer.getClientRects().length > 0
    );
    const mobileNavOffset = window.innerWidth < 768 ? 64 : 0;
    const reachedFooterStart =
      hasVisibleFooter && footer
        ? footer.getBoundingClientRect().top <= viewportHeight - mobileNavOffset
        : false;

    const remaining = docHeight - (scrollY + viewportHeight);
    const progress = scrollY / scrollable;
    setIsNearEnd(
      reachedFooterStart ||
        remaining <= END_THRESHOLD_PX ||
        progress >= END_PROGRESS_RATIO
    );
  }, []);

  useEffect(() => {
    let rafId: number | null = null;

    const scheduleCheck = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        checkScrollPosition();
      });
    };

    checkScrollPosition();
    const postNavTimer = window.setTimeout(checkScrollPosition, 250);

    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });

    return () => {
      window.clearTimeout(postNavTimer);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
    };
  }, [pathname, checkScrollPosition]);

  const handleScrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const isVisible = isNearEnd && !isCartOpen;

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="Back to top"
      title="Back to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={cn(
        "fixed bottom-20 right-4 md:bottom-6 md:right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full",
        "bg-white/95 dark:bg-zinc-800/95 text-zinc-900 dark:text-zinc-100 backdrop-blur-md",
        "ring-1 ring-black/10 dark:ring-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.22)]",
        "hover:bg-amber-500 hover:text-zinc-950 hover:ring-amber-400/50 dark:hover:bg-amber-500 dark:hover:text-zinc-950",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 active:scale-95",
        "transition-all duration-300 ease-out cursor-pointer group",
        isVisible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-3 pointer-events-none"
      )}
    >
      <ArrowUp className="h-5 w-5 stroke-[2.25] transition-transform duration-200 group-hover:-translate-y-0.5" />
    </button>
  );
}
