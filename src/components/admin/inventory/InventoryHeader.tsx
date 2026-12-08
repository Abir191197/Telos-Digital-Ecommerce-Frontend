"use client";

import React from "react";
import Link from "next/link";
import {
  RefreshCw,
  History,
  Download,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface InventoryHeaderProps {
  isFetching: boolean;
  onRefresh: () => void;
  onExportCSV: () => void;
}

export function InventoryHeader({
  isFetching,
  onRefresh,
  onExportCSV,
}: InventoryHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:pb-3 md:border-b md:border-border/60">
      <div className="hidden md:block">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
          Stock &amp; Inventory Management
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Real-time stock balances, custom threshold watchlist, and low-inventory alarms.
        </p>
      </div>

      <div className="flex items-center gap-2 self-start sm:self-auto">
        <button
          type="button"
          onClick={onRefresh}
          disabled={isFetching}
          className="h-9 px-3 rounded-xl border border-border/60 bg-card hover:bg-muted text-foreground font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
          title="Refresh stock balances"
        >
          <RefreshCw
            className={cn(
              "h-3.5 w-3.5 text-muted-foreground",
              isFetching && "animate-spin text-amber-500"
            )}
          />
          <span className="hidden sm:inline">Refresh</span>
        </button>

        <Link
          href="/dashboard/inventory/audit"
          className="h-9 px-3 rounded-xl bg-primary/10 hover:bg-primary/20 text-amber-600 dark:text-amber-400 font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          title="View Stock Audit Trail"
        >
          <History className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Audit Trail</span>
        </Link>

        <button
          type="button"
          onClick={onExportCSV}
          className="h-9 px-3 rounded-xl border border-border/60 bg-card hover:bg-muted text-foreground font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          title="Export filtered stock list to CSV"
        >
          <Download className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="hidden sm:inline">Export CSV</span>
        </button>
      </div>
    </div>
  );
}
