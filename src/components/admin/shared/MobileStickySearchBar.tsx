"use client";

import React from "react";
import Link from "next/link";
import { Plus, Search, X } from "lucide-react";

interface MobileStickySearchBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  placeholder?: string;
  addHref?: string;
  addLabel?: string;
  onAddClick?: () => void;
}

/**
 * Shared mobile-only sticky search dock rendered flush below the admin topbar.
 * Optionally exposes a primary `+ Add` action button or link.
 */
export function MobileStickySearchBar({
  searchQuery,
  onSearchChange,
  placeholder = "Search...",
  addHref,
  addLabel = "Add",
  onAddClick,
}: MobileStickySearchBarProps) {
  return (
    <div className="md:hidden sticky top-16 z-25 -mx-4 -mt-4 sm:-mx-5 sm:-mt-5 px-4 sm:px-5 py-2.5 bg-background/95 backdrop-blur-xl border-b border-border/60 shadow-xs flex items-center gap-2">
      <div className="relative flex-1 min-w-0">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <input
          type="text"
          placeholder={placeholder}
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="h-10 w-full rounded-xl bg-muted/40 pl-10 pr-8 text-xs font-medium text-foreground focus:bg-background focus:ring-1.5 focus:ring-amber-500/40 focus:outline-none transition-all placeholder:text-muted-foreground/60 border border-border/50"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {addHref ? (
        <Link
          href={addHref}
          className="h-10 px-3.5 rounded-xl bg-amber-500 text-stone-950 hover:bg-amber-400 active:scale-95 transition-all text-xs font-bold inline-flex items-center gap-1.5 shadow-sm shadow-amber-500/20 shrink-0"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" />
          <span>{addLabel}</span>
        </Link>
      ) : onAddClick ? (
        <button
          type="button"
          onClick={onAddClick}
          className="h-10 px-3.5 rounded-xl bg-amber-500 text-stone-950 hover:bg-amber-400 active:scale-95 transition-all text-xs font-bold inline-flex items-center gap-1.5 shadow-sm shadow-amber-500/20 shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4 stroke-[2.5]" />
          <span>{addLabel}</span>
        </button>
      ) : null}
    </div>
  );
}
