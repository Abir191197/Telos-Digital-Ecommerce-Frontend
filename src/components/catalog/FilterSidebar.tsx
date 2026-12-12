"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Check, ChevronDown, Search, Star } from "lucide-react";

interface FilterSidebarProps {
  availableBrands: { name: string; count: number }[];
  selectedBrands: string[];
  onToggleBrand: (brand: string) => void;

  minPrice?: number;
  maxPrice?: number;
  priceBounds: { min: number; max: number };
  onPriceChange: (min?: number, max?: number) => void;

  selectedRating?: number;
  onSelectRating: (rating?: number) => void;

  inStockOnly: boolean;
  onToggleInStock: () => void;

  onSaleOnly: boolean;
  onToggleOnSale: () => void;

  onResetAll?: () => void;
  hasActiveFilters: boolean;
  hideHeader?: boolean;
  className?: string;
}

function FacetSection({
  title,
  meta,
  defaultOpen = true,
  isLast = false,
  className,
  contentClassName,
  children,
}: {
  title: string;
  meta?: string;
  defaultOpen?: boolean;
  isLast?: boolean;
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div
      className={cn(
        "py-3.5",
        !isLast && "border-b border-border/50",
        isLast && "pb-0",
        className
      )}
    >
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-2 text-left cursor-pointer group shrink-0"
      >
        <span className="text-[13px] font-bold text-foreground tracking-tight">
          {title}
        </span>
        <span className="flex items-center gap-2 shrink-0">
          {meta && (
            <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 tabular-nums">
              {meta}
            </span>
          )}
          <ChevronDown
            className={cn(
              "h-4 w-4 text-zinc-500 dark:text-zinc-400 group-hover:text-foreground transition-transform duration-200",
              isOpen && "rotate-180"
            )}
          />
        </span>
      </button>

      {isOpen && <div className={cn("pt-2.5", contentClassName)}>{children}</div>}
    </div>
  );
}

function ToggleRow({
  label,
  checked,
  onToggle,
}: {
  label: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      className="w-full flex items-center justify-between gap-3 py-1 text-left cursor-pointer group"
    >
      <span
        className={cn(
          "text-[13px] transition-colors",
          checked
            ? "font-semibold text-foreground"
            : "font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-foreground"
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200",
          checked
            ? "bg-zinc-900 dark:bg-amber-500"
            : "bg-zinc-200 dark:bg-zinc-700"
        )}
      >
        <span
          className={cn(
            "inline-block h-3.5 w-3.5 rounded-full bg-white dark:bg-zinc-950 shadow-xs transition-transform duration-200",
            checked ? "translate-x-[18px]" : "translate-x-[3px]"
          )}
        />
      </span>
    </button>
  );
}

export function FilterSidebar({
  availableBrands,
  selectedBrands,
  onToggleBrand,
  minPrice,
  maxPrice,
  priceBounds,
  onPriceChange,
  selectedRating,
  onSelectRating,
  inStockOnly,
  onToggleInStock,
  onSaleOnly,
  onToggleOnSale,
  onResetAll,
  hasActiveFilters,
  hideHeader = false,
  className,
}: FilterSidebarProps) {
  const [brandSearch, setBrandSearch] = useState("");

  const activeFilterCount =
    selectedBrands.length +
    (minPrice !== undefined || maxPrice !== undefined ? 1 : 0) +
    (selectedRating !== undefined ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (onSaleOnly ? 1 : 0);

  const visibleBrands = useMemo(() => {
    const q = brandSearch.trim().toLowerCase();
    if (!q) return availableBrands;
    return availableBrands.filter((b) => b.name.toLowerCase().includes(q));
  }, [availableBrands, brandSearch]);

  const brandListRef = useRef<HTMLDivElement>(null);
  const [hasMoreBrandsBelow, setHasMoreBrandsBelow] = useState(false);

  const syncBrandScrollCue = () => {
    const el = brandListRef.current;
    if (!el) return;
    setHasMoreBrandsBelow(el.scrollHeight - el.scrollTop - el.clientHeight > 6);
  };

  useEffect(() => {
    syncBrandScrollCue();
    const el = brandListRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(syncBrandScrollCue);
    ro.observe(el);
    return () => ro.disconnect();
  }, [visibleBrands.length]);

  // Dual-thumb price range slider math
  const hasPriceSpan = priceBounds.max > priceBounds.min;
  const priceSpan = Math.max(1, priceBounds.max - priceBounds.min);
  const priceStep =
    priceSpan >= 50000 ? 500 : priceSpan >= 10000 ? 250 : priceSpan >= 2000 ? 100 : 50;
  const sliderMin = Math.max(
    priceBounds.min,
    Math.min(minPrice ?? priceBounds.min, maxPrice ?? priceBounds.max)
  );
  const sliderMax = Math.min(
    priceBounds.max,
    Math.max(maxPrice ?? priceBounds.max, sliderMin)
  );
  const minPercent = hasPriceSpan
    ? ((sliderMin - priceBounds.min) / priceSpan) * 100
    : 0;
  const maxPercent = hasPriceSpan
    ? ((sliderMax - priceBounds.min) / priceSpan) * 100
    : 100;

  const rangeThumbClass =
    "pointer-events-none absolute inset-0 w-full h-full appearance-none bg-transparent focus:outline-none " +
    "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-3.5 [&::-webkit-slider-thumb]:w-3.5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white dark:[&::-webkit-slider-thumb]:bg-zinc-900 [&::-webkit-slider-thumb]:border-[1.5px] [&::-webkit-slider-thumb]:border-amber-500 [&::-webkit-slider-thumb]:shadow-[0_1px_3px_rgba(0,0,0,0.18)] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110 " +
    "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-3.5 [&::-moz-range-thumb]:w-3.5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white dark:[&::-moz-range-thumb]:bg-zinc-900 [&::-moz-range-thumb]:border-[1.5px] [&::-moz-range-thumb]:border-amber-500 [&::-moz-range-thumb]:shadow-[0_1px_3px_rgba(0,0,0,0.18)] [&::-moz-range-thumb]:cursor-pointer";

  return (
    <div className={cn("w-full flex flex-col min-h-0 flex-1", className)}>
      {/* Header & Reset */}
      {!hideHeader && (
        <div className="shrink-0 flex items-center justify-between gap-2 pb-3 border-b border-border/50">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-extrabold tracking-tight text-foreground">
              Filters
            </h3>
            {activeFilterCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#18181b] text-white dark:bg-amber-500 dark:text-zinc-950 px-1.5 text-[11px] font-bold tabular-nums">
                {activeFilterCount}
              </span>
            )}
          </div>

          {hasActiveFilters && onResetAll && (
            <button
              type="button"
              onClick={onResetAll}
              className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      )}

      {/* 1. Availability Switches */}
      <div className="shrink-0 py-3 border-b border-border/50 space-y-1.5">
        <ToggleRow
          label="In Stock Only"
          checked={inStockOnly}
          onToggle={onToggleInStock}
        />
        <ToggleRow
          label="On Sale"
          checked={onSaleOnly}
          onToggle={onToggleOnSale}
        />
      </div>

      {/* 2. Price Range Accordion */}
      <FacetSection title="Price Range" className="shrink-0">
        <div className="space-y-3">
          {/* Dual-Thumb Range Slider */}
          {hasPriceSpan && (
            <div className="relative h-4 flex items-center select-none">
              {/* Base Track */}
              <div className="w-full h-1 rounded-full bg-zinc-200/80 dark:bg-zinc-700/80" />
              {/* Active Range Fill */}
              <div
                className="absolute h-1 rounded-full bg-amber-500/85 dark:bg-amber-400/90 pointer-events-none"
                style={{
                  left: `${minPercent}%`,
                  right: `${100 - maxPercent}%`,
                }}
              />
              {/* Min Thumb */}
              <input
                type="range"
                aria-label="Minimum price"
                min={priceBounds.min}
                max={priceBounds.max}
                step={priceStep}
                value={sliderMin}
                onChange={(e) => {
                  const next = Math.min(Number(e.target.value), sliderMax);
                  onPriceChange(
                    next <= priceBounds.min ? undefined : next,
                    maxPrice
                  );
                }}
                className={cn(rangeThumbClass, minPercent > 90 ? "z-30" : "z-20")}
              />
              {/* Max Thumb */}
              <input
                type="range"
                aria-label="Maximum price"
                min={priceBounds.min}
                max={priceBounds.max}
                step={priceStep}
                value={sliderMax}
                onChange={(e) => {
                  const next = Math.max(Number(e.target.value), sliderMin);
                  onPriceChange(
                    minPrice,
                    next >= priceBounds.max ? undefined : next
                  );
                }}
                className={cn(rangeThumbClass, "z-20")}
              />
            </div>
          )}

          {/* Bordered Min / Max inputs with inline ৳ prefix */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                Min
              </label>
              <div className="flex items-center h-9 rounded-xl border border-border/80 bg-background/70 px-2.5 focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-500/20 transition-all">
                <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mr-1 select-none">
                  ৳
                </span>
                <input
                  type="number"
                  inputMode="numeric"
                  placeholder={priceBounds.min.toString()}
                  value={minPrice ?? ""}
                  onChange={(e) =>
                    onPriceChange(
                      e.target.value ? Number(e.target.value) : undefined,
                      maxPrice
                    )
                  }
                  className="w-full min-w-0 bg-transparent text-xs font-semibold text-foreground placeholder:text-zinc-400 focus:outline-none tabular-nums [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                Max
              </label>
              <div className="flex items-center h-9 rounded-xl border border-border/80 bg-background/70 px-2.5 focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-500/20 transition-all">
                <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mr-1 select-none">
                  ৳
                </span>
                <input
                  type="number"
                  inputMode="numeric"
                  placeholder={priceBounds.max.toString()}
                  value={maxPrice ?? ""}
                  onChange={(e) =>
                    onPriceChange(
                      minPrice,
                      e.target.value ? Number(e.target.value) : undefined
                    )
                  }
                  className="w-full min-w-0 bg-transparent text-xs font-semibold text-foreground placeholder:text-zinc-400 focus:outline-none tabular-nums [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
              </div>
            </div>
          </div>
        </div>
      </FacetSection>

      {/* 3. Brand Accordion (Flex-bounded dynamically to viewport so Rating below never clips) */}
      {availableBrands.length > 0 && (
        <FacetSection
          title="Brand"
          className="flex flex-col min-h-0 flex-1"
          contentClassName="flex flex-col min-h-0 flex-1"
        >
          <div className="flex flex-col min-h-0 flex-1 space-y-2">
            {availableBrands.length > 6 && (
              <div className="relative shrink-0">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                <input
                  type="text"
                  value={brandSearch}
                  onChange={(e) => setBrandSearch(e.target.value)}
                  placeholder="Search brands..."
                  className="h-8 w-full rounded-lg border border-border/80 bg-background/70 pl-8 pr-2.5 text-xs text-foreground placeholder:text-zinc-400 focus:border-amber-500 focus:outline-none"
                />
              </div>
            )}

            <div className="relative flex-1 min-h-0 flex flex-col">
              <div
                ref={brandListRef}
                onScroll={syncBrandScrollCue}
                className="flex-1 min-h-[84px] max-h-52 lg:max-h-[clamp(96px,calc(100vh-540px),280px)] overflow-y-auto overscroll-contain space-y-0.5 pr-1.5 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-zinc-300/90 dark:[&::-webkit-scrollbar-thumb]:bg-zinc-700 hover:[&::-webkit-scrollbar-thumb]:bg-zinc-400"
              >
                {visibleBrands.map(({ name, count }) => {
                  const isChecked = selectedBrands.includes(name);
                  return (
                    <button
                      key={name}
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => onToggleBrand(name)}
                      className={cn(
                        "w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg text-xs transition-colors cursor-pointer text-left",
                        isChecked
                          ? "bg-secondary/80 text-foreground font-semibold"
                          : "text-zinc-700 dark:text-zinc-300 hover:bg-muted/50 hover:text-foreground font-medium"
                      )}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={cn(
                            "flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors",
                            isChecked
                              ? "bg-[#18181b] border-[#18181b] text-white dark:bg-amber-500 dark:border-amber-500 dark:text-zinc-950"
                              : "border-zinc-300 dark:border-zinc-600 bg-background"
                          )}
                        >
                          {isChecked && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                        </span>
                        <span className="truncate">{name}</span>
                      </span>

                      <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 tabular-nums shrink-0">
                        {count}
                      </span>
                    </button>
                  );
                })}

                {visibleBrands.length === 0 && (
                  <p className="py-2 text-xs text-zinc-500 dark:text-zinc-400">
                    No matching brands
                  </p>
                )}
              </div>

              {/* Subtle bottom fade cue when more brands sit below */}
              {hasMoreBrandsBelow && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-card via-card/80 to-transparent"
                />
              )}
            </div>
          </div>
        </FacetSection>
      )}

      {/* 4. Customer Rating Accordion (Compact 1-Row Segmented Pills — Always visible) */}
      <FacetSection title="Customer Rating" isLast className="shrink-0">
        <div
          className="grid grid-cols-3 gap-1.5"
          role="radiogroup"
          aria-label="Minimum customer rating"
        >
          {[4, 3, 2].map((r) => {
            const isSelected = selectedRating === r;
            return (
              <button
                key={r}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectRating(isSelected ? undefined : r)}
                className={cn(
                  "inline-flex h-8 items-center justify-center gap-1 rounded-xl border text-xs font-semibold tabular-nums transition-colors cursor-pointer",
                  isSelected
                    ? "bg-[#18181b] text-white border-[#18181b] dark:bg-amber-500 dark:text-zinc-950 dark:border-amber-500"
                    : "bg-secondary/75 hover:bg-secondary text-foreground border-transparent"
                )}
              >
                <Star
                  className={cn(
                    "h-3.5 w-3.5 shrink-0",
                    isSelected
                      ? "fill-amber-400 text-amber-400 dark:fill-zinc-950 dark:text-zinc-950"
                      : "fill-amber-500 text-amber-500"
                  )}
                />
                <span>{r}+</span>
              </button>
            );
          })}
        </div>
      </FacetSection>
    </div>
  );
}
