"use client";

import React from "react";
import { CreditCard, Clock, ShieldCheck, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaymentKpiStripProps {
  totalCount: number;
  pendingCount: number;
  pendingAmount: number;
  verifiedAmount: number;
}

export function PaymentKpiStrip({
  totalCount,
  pendingCount,
  pendingAmount,
  verifiedAmount,
}: PaymentKpiStripProps) {
  const cards = [
    {
      title: "Total Logged",
      value: totalCount.toString(),
      subtext: "All Recorded Transactions",
      icon: CreditCard,
      iconBg: "bg-amber-500/10 text-amber-500",
      pillClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      pillText: "All-time",
      shimmer: "via-amber-500/40",
      valueClass: "text-foreground",
    },
    {
      title: "Pending Verification",
      value: pendingCount.toString(),
      badgeAmount: `(৳${pendingAmount.toLocaleString()})`,
      subtext: pendingCount > 0 ? "Awaiting Admin Action" : "Zero Backlog",
      icon: Clock,
      iconBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
      pillClass:
        pendingCount > 0
          ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold"
          : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      pillText: pendingCount > 0 ? `${pendingCount} In Queue` : "All Cleared",
      shimmer: "via-amber-500/40",
      valueClass: "text-amber-600 dark:text-amber-400",
    },
    {
      title: "Verified Settlement",
      value: `৳${verifiedAmount.toLocaleString()}`,
      subtext: "Net Reconciled Collections",
      icon: ShieldCheck,
      iconBg: "bg-emerald-500/10 text-emerald-500",
      pillClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      pillText: "Secured Funds",
      shimmer: "via-emerald-500/40",
      valueClass: "text-emerald-600 dark:text-emerald-400",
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
                  "text-2xl font-bold tracking-tight leading-none tabular-nums flex items-baseline gap-1.5 flex-wrap",
                  c.valueClass
                )}
              >
                <span>{c.value}</span>
                {c.badgeAmount && (
                  <span className="text-xs font-semibold text-muted-foreground/80 font-sans tracking-normal">
                    {c.badgeAmount}
                  </span>
                )}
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
