"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";
import type { Order } from "@/types/order.types";

interface ProfileInsightsCardsProps {
  orders: Order[];
}

export function ProfileInsightsCards({ orders }: ProfileInsightsCardsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4">
      <div className="rounded-2xl border border-border/70 bg-card p-4 space-y-1 shadow-xs">
        <span className="text-[11px] font-semibold tracking-wide text-muted-foreground">
          Total Orders
        </span>
        <p className="text-lg sm:text-xl font-bold text-foreground tabular-nums">
          {orders.length} Orders
        </p>
        <p className="text-[11px] text-muted-foreground">Across Bangladesh</p>
      </div>

      <div className="rounded-2xl border border-border/70 bg-card p-4 space-y-1 shadow-xs">
        <span className="text-[11px] font-semibold tracking-wide text-muted-foreground">
          Delivery Zone
        </span>
        <p className="text-lg sm:text-xl font-bold text-foreground">Inside Dhaka</p>
        <p className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold">
          Next-Day RedX
        </p>
      </div>

      <div className="col-span-2 sm:col-span-1 rounded-2xl border border-border/70 bg-card p-4 space-y-1 shadow-xs">
        <span className="text-[11px] font-semibold tracking-wide text-muted-foreground">
          Account Security
        </span>
        <p className="text-lg sm:text-xl font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5" />
          <span>Protected</span>
        </p>
        <p className="text-[11px] text-muted-foreground">SSL Encrypted 256-bit</p>
      </div>
    </div>
  );
}
