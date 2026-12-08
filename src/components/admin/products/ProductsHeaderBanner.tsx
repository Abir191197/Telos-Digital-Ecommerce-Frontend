"use client";

import React from "react";
import Link from "next/link";
import { Plus } from "lucide-react";

export function ProductsHeaderBanner() {
  return (
    <div className="hidden sm:block relative overflow-hidden rounded-2xl sm:rounded-3xl border-none bg-card p-4 sm:p-7 admin-card">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            <span className="text-[11px] font-mono font-semibold text-amber-600 dark:text-amber-400">
              Catalog &amp; Warehouse
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Manage Products
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Live stock balances, catalog health, valuation, and SKU control.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap self-stretch sm:self-auto">
          <Link
            href="/dashboard/products/create"
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl sm:rounded-2xl bg-amber-500 hover:bg-amber-400 text-zinc-950 px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-bold shadow-xs active:scale-95 transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Create Product</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
