"use client";

import React from "react";
import { Heart, LayoutGrid, List, Trash2, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";

interface WishlistHeaderProps {
  itemCount: number;
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
  onClearWishlist: () => void;
  inStockCount: number;
  allMoved: boolean;
  onMoveAllToCart: () => void;
}

export function WishlistHeader({
  itemCount,
  viewMode,
  onViewModeChange,
  onClearWishlist,
  inStockCount,
  allMoved,
  onMoveAllToCart,
}: WishlistHeaderProps) {
  return (
    <div className="flex items-end justify-between gap-3 sm:gap-4 pb-4 md:pb-6 border-b border-border/60">
      <div className="min-w-0 flex-1">
        <div className="mb-1 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider leading-none text-amber-700 dark:text-amber-400">
          <Heart className="h-3.5 w-3.5 shrink-0 fill-current" />
          <span>Saved Favorites</span>
        </div>
        <h1 className="text-xl sm:text-3xl font-extrabold text-foreground tracking-tight leading-tight tabular-nums">
          My Wishlist ({itemCount})
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-snug line-clamp-1 sm:line-clamp-2">
          Live Bangladesh pricing, authentic manufacturer distributor warranty, and real-time inventory.
        </p>
      </div>

      {/* Action Buttons & View Toggle (accessible on both mobile & desktop) */}
      <div className="flex items-center justify-end gap-2 sm:gap-3 shrink-0">
        {/* Grid vs List View Toggle Pill (desktop) */}
        <div className="hidden md:flex items-center rounded-full bg-secondary/80 dark:bg-zinc-800/80 p-1">
          <button
            type="button"
            onClick={() => onViewModeChange("grid")}
            aria-label="Grid view"
            className={cn(
              "flex h-7 w-7 items-center justify-center rounded-full transition-all cursor-pointer",
              viewMode === "grid"
                ? "bg-card text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange("list")}
            aria-label="List view"
            className={cn(
              "flex h-7 w-7 items-center justify-center rounded-full transition-all cursor-pointer",
              viewMode === "list"
                ? "bg-card text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <List className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClearWishlist}
            aria-label="Clear wishlist"
            className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-full border-0 bg-secondary/80 dark:bg-zinc-800/80 hover:bg-red-500/15 hover:text-red-700 dark:hover:text-red-400 px-2.5 sm:px-3.5 text-xs font-bold text-foreground transition-colors cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">Clear All</span>
          </button>

          <button
            type="button"
            disabled={inStockCount === 0}
            onClick={onMoveAllToCart}
            className={cn(
              "inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-full border-0 px-3 sm:px-4 text-xs font-bold transition-colors active:scale-[0.98] cursor-pointer whitespace-nowrap",
              inStockCount === 0
                ? "opacity-50 cursor-not-allowed bg-muted text-muted-foreground"
                : allMoved
                ? "bg-emerald-700 text-white"
                : "bg-amber-500 hover:bg-amber-400 text-zinc-950"
            )}
          >
            <ShoppingCart className="h-3.5 w-3.5 shrink-0" />
            <span>{allMoved ? "Added!" : "Add All"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
