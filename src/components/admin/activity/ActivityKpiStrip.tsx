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
    <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 pb-2 sm:pb-0 sm:mx-0 sm:px-0 sm:overflow-visible sm:grid sm:grid-cols-3 gap-3 sm:gap-4">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div
            key={c.title}
            className="group relative overflow-hidden shrink-0 w-[72vw] max-w-[280px] snap-start sm:w-auto sm:max-w-none rounded-3xl bg-card p-4 sm:p-5 admin-card border-none flex flex-col justify-between"
          >
            {/* Top Row: Label + Themed Icon Pill */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-medium text-muted-foreground leading-tight">
                {c.title}
              </span>
              <div
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-2xl shrink-0",
                  c.iconBg
                )}
              >
                <Icon className="h-4.5 w-4.5" />
              </div>
            </div>

            {/* Middle: Big Metric Number */}
            <div className="space-y-1.5 my-auto">
              <div
                className={cn(
                  "text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-none font-mono tabular-nums flex items-baseline gap-1.5 flex-wrap",
                  c.valueClass
                )}
              >
                <span>{c.value}</span>
              </div>
              <p className="text-[11px] text-muted-foreground font-medium flex items-center gap-1">
                {c.subtext}
              </p>
            </div>

            {/* Bottom: Micro Status Pill */}
            <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between gap-2">
              <span
                className={cn(
                  "text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1",
                  c.pillClass
                )}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                {c.pillText}
              </span>

              <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground/40 group-hover:text-amber-500 transition-colors duration-150" />
            </div>
          </div>
        );
      })}
    </div>
  );
}
