"use client";

import React from "react";
import { ShoppingCart, AlertCircle, TrendingUp, Sparkles, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CartKpiStripProps {
  totalActiveCarts: number;
  abandonedValue: number;
  abandonedCount: number;
  highValueCount: number;
}

export function CartKpiStrip({
  totalActiveCarts,
  abandonedValue,
  abandonedCount,
  highValueCount,
}: CartKpiStripProps) {
  const cards = [
    {
      title: "Active Shopper Carts",
      value: totalActiveCarts.toString(),
      subtext: "Customers actively adding items",
      icon: ShoppingCart,
      iconBg: "bg-emerald-500/10 text-emerald-500",
      pillClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      pillText: "Live Sessions",
      shimmer: "via-emerald-500/40",
      valueClass: "text-emerald-600 dark:text-emerald-400",
    },
    {
      title: "Abandoned Cart Pipeline",
      value: `৳${abandonedValue.toLocaleString()}`,
      subtext: `${abandonedCount} idle checkouts (>2 hours)`,
      icon: AlertCircle,
      iconBg: "bg-rose-500/15 text-rose-600 dark:text-rose-400",
      pillClass: "bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold",
      pillText: "Recovery Target",
      shimmer: "via-rose-500/40",
      valueClass: "text-rose-600 dark:text-rose-400",
    },
    {
      title: "High-Ticket Bags (>৳50k)",
      value: highValueCount.toString(),
      subtext: "Prime conversion opportunities",
      icon: Sparkles,
      iconBg: "bg-amber-500/10 text-amber-500",
      pillClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold",
      pillText: "VIP Intent",
      shimmer: "via-amber-500/40",
      valueClass: "text-foreground",
    },
  ];

  return (
    <div className="flex overflow-x-auto snap-x snap-mandatory scroll-px-4 no-scrollbar -mx-4 px-4 pb-1 sm:pb-0 sm:mx-0 sm:px-0 sm:overflow-visible sm:grid sm:grid-cols-3 gap-3 sm:gap-4">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.title}
            className="group relative overflow-hidden shrink-0 w-[68vw] max-w-[260px] snap-start sm:w-auto sm:max-w-none rounded-2xl bg-card p-3.5 sm:p-4 admin-card border-none flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-muted-foreground leading-tight">
                {c.title}
              </span>
              <div
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-lg shrink-0",
                  c.iconBg
                )}
              >
                <Icon className="h-3.5 w-3.5" />
              </div>
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <div
                className={cn(
                  "text-2xl font-bold tracking-tight leading-none tabular-nums",
                  c.valueClass
                )}
              >
                {c.value}
              </div>
              <span
                className={cn(
                  "text-[10px] font-semibold px-2 py-0.5 rounded-full inline-flex items-center gap-1 shrink-0",
                  c.pillClass
                )}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                {c.pillText}
              </span>
            </div>

            <p className="text-[11px] text-muted-foreground truncate">
              {c.subtext}
            </p>
          </div>
        );
      })}
    </div>
  );
}
