import React from "react";
import Link from "next/link";
import { Package, LayoutGrid, ArrowRight } from "lucide-react";
import { ROUTES } from "@/constants";

interface MegaMenuFeatureCardsProps {
  categoryCount: number;
  onClose: () => void;
}

export function MegaMenuFeatureCards({
  categoryCount,
  onClose,
}: MegaMenuFeatureCardsProps) {
  return (
    <div className="md:col-span-3 lg:col-span-3 p-4 flex flex-col justify-between gap-3 bg-card">
      {/* Card 1: Explore All Products */}
      <div className="flex-1 flex flex-col justify-between rounded-2xl border border-amber-500/20 bg-amber-500/[0.06] dark:bg-amber-500/[0.08] p-4 transition-colors">
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-card border border-border/60 shadow-2xs text-amber-700 dark:text-amber-400">
              <Package className="h-5 w-5 stroke-[2.2]" />
            </div>
            <span className="rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400 px-2 py-0.5 text-[10px] font-bold tabular-nums">
              250+ Items
            </span>
          </div>
          <h4 className="text-sm font-extrabold text-foreground tracking-tight">
            Explore All Products
          </h4>
          <p className="mt-1 text-[11px] text-muted-foreground leading-snug">
            Filter by price, brands, in-stock items, and certified BD warranties.
          </p>
        </div>
        <div className="pt-3">
          <Link
            href={ROUTES.PRODUCTS}
            onClick={onClose}
            className="group flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 px-3 py-2 text-xs font-bold shadow-xs transition-colors active:scale-95"
          >
            <span>Browse Catalog</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Card 2: Full Category Directory */}
      <div className="flex-1 flex flex-col justify-between rounded-2xl border border-border/70 bg-muted/40 dark:bg-zinc-900/70 p-4 transition-colors">
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#18181b] text-amber-400 dark:bg-zinc-800 shadow-2xs">
              <LayoutGrid className="h-5 w-5 stroke-[2.2]" />
            </div>
            <span className="rounded-full bg-muted text-foreground border border-border/60 px-2 py-0.5 text-[10px] font-bold tabular-nums">
              {categoryCount} Aisles
            </span>
          </div>
          <h4 className="text-sm font-extrabold text-foreground tracking-tight">
            Category Directory
          </h4>
          <p className="mt-1 text-[11px] text-muted-foreground leading-snug">
            Comprehensive department directory and curated niche collections.
          </p>
        </div>
        <div className="pt-3">
          <Link
            href={ROUTES.CATEGORIES}
            onClick={onClose}
            className="group flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#18181b] hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-white dark:text-zinc-950 px-3 py-2 text-xs font-bold shadow-xs transition-colors active:scale-95"
          >
            <span>All Categories</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
