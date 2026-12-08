"use client";

import React from "react";
import Link from "next/link";
import { Plus } from "lucide-react";

export function ProductsHeaderBanner() {
  return (
    <div className="hidden sm:flex items-center justify-between gap-4 pb-3 border-b border-border/60">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
          Manage Products
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Live stock balances, catalog health, valuation, and SKU control.
        </p>
      </div>

      <div className="flex items-center gap-2.5 shrink-0">
        <Link
          href="/dashboard/products/create"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 px-3.5 py-2 text-xs font-semibold shadow-xs active:scale-95 transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Create Product</span>
        </Link>
      </div>
    </div>
  );
}
