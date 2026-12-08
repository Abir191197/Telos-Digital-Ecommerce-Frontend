"use client";

import React from "react";
import { RotateCcw, SlidersHorizontal, X } from "lucide-react";

interface MobileFilterSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  onReset?: () => void;
  isFiltered?: boolean;
  children: React.ReactNode;
}

/**
 * Shared mobile-only slide-up bottom sheet for filtering and sorting admin lists.
 */
export function MobileFilterSheet({
  open,
  onClose,
  title = "Filters",
  onReset,
  isFiltered = false,
  children,
}: MobileFilterSheetProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] md:hidden bg-black/50 backdrop-blur-xs flex items-end"
      onClick={onClose}
    >
      <div
        className="w-full max-h-[85dvh] flex flex-col bg-card border-t border-border/60 rounded-t-3xl shadow-2xl animate-in slide-in-from-bottom duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-border/60 shrink-0">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-amber-500" />
            <h3 className="text-sm font-black tracking-tight text-foreground">
              {title}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {onReset && isFiltered && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close filters"
              className="p-1.5 rounded-lg bg-muted/60 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto px-5 py-4 space-y-5">{children}</div>

        <div className="px-5 pt-3 pb-6 border-t border-border/60 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-amber-500 text-stone-950 font-black text-xs uppercase tracking-widest shadow-sm hover:bg-amber-400 active:scale-[0.99] transition-all cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
