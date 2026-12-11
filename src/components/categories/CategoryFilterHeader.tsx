"use client";

import React from "react";
import { m } from "framer-motion";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { CATEGORY_GROUPS, fadeInUp } from "./categoryConfig";

interface CategoryFilterHeaderProps {
  selectedGroup: string;
  searchQuery: string;
  filteredCount: number;
  totalCount: number;
  onGroupChange: (groupId: string) => void;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClearSearch: () => void;
  onResetFilters: () => void;
}

export function CategoryFilterHeader({
  selectedGroup,
  searchQuery,
  filteredCount,
  totalCount,
  onGroupChange,
  onSearchChange,
  onClearSearch,
  onResetFilters,
}: CategoryFilterHeaderProps) {
  return (
    <m.section
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      aria-label="Category Filters"
      className="container px-3 sm:px-6"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border/40">
        {/* Group Filter Pills */}
        <div className="hidden md:flex items-center gap-2 overflow-x-auto">
          {CATEGORY_GROUPS.map((group) => {
            const isActive = selectedGroup === group.id;
            return (
              <button
                key={group.id}
                onClick={() => onGroupChange(group.id)}
                className={cn(
                  "shrink-0 rounded-full border-0 px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer",
                  isActive
                    ? "bg-amber-500 text-zinc-950 shadow-xs"
                    : "bg-secondary/80 text-zinc-700 dark:text-zinc-300 hover:bg-secondary hover:text-foreground"
                )}
              >
                {group.label}
              </button>
            );
          })}
        </div>

        {/* Instant Category Search Input */}
        <div className="relative w-full md:w-72 shrink-0">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={onSearchChange}
            placeholder="Search categories..."
            className="w-full rounded-full bg-card storefront-surface pl-10 pr-9 py-2 text-xs sm:text-sm font-medium text-foreground placeholder:text-muted-foreground/70 focus:outline-hidden focus:ring-2 focus:ring-amber-500/40 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={onClearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
              aria-label="Clear category search"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Showing <strong className="text-foreground">{filteredCount}</strong> of{" "}
          {totalCount} categories
        </span>
        {(selectedGroup !== "all" || searchQuery) && (
          <button
            type="button"
            onClick={onResetFilters}
            className="text-amber-600 dark:text-amber-400 font-bold hover:underline cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>
    </m.section>
  );
}
