"use client";

import React from "react";
import { History, ShieldAlert, CheckCircle2, ShieldCheck, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActivityKpiStripProps {
  totalCount: number;
  criticalCount: number;
  securityCount: number;
}

export function ActivityKpiStrip({
  totalCount,
  criticalCount,
  securityCount,
}: ActivityKpiStripProps) {
  const cards = [
    {
      title: "Total Audit Events",
      value: totalCount.toString(),
      subtext: "Logged across all admin surfaces",
      icon: History,
      iconBg: "bg-amber-500/10 text-amber-500",
      pillClass: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      pillText: "All-time",
      shimmer: "via-amber-500/40",
      valueClass: "text-foreground",
    },
    {
      title: "Security & Auth Events",
      value: securityCount.toString(),
      subtext: "Logins, 2FA, SSL, Policies",
      icon: ShieldCheck,
      iconBg: "bg-primary/10 text-amber-600 dark:text-amber-400",
      pillClass: "bg-primary/10 text-amber-600 dark:text-amber-400",
      pillText: "Protected Hub",
      valueClass: "text-foreground",
    },
    {
      title: "High / Critical Alerts",
      value: criticalCount.toString(),
      subtext: criticalCount > 0 ? "Requires Admin Attention" : "Zero Security Incidents",
      icon: ShieldAlert,
      iconBg:
        criticalCount > 0
          ? "bg-rose-500/15 text-rose-600 dark:text-rose-400"
          : "bg-emerald-500/10 text-emerald-500",
      pillClass:
        criticalCount > 0
          ? "bg-rose-500/10 text-rose-600 dark:text-rose-400 font-semibold"
          : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      pillText: criticalCount > 0 ? `${criticalCount} Flagged` : "All Clear",
      valueClass:
        criticalCount > 0
          ? "text-rose-600 dark:text-rose-400"
          : "text-emerald-600 dark:text-emerald-400",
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
