"use client";

import React, { useEffect, useState } from "react";
import { LucideIcon, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  title: string;
  rawValue: number;
  prefix?: string;
  suffix?: string;
  change: string;
  isPositive: boolean;
  icon: LucideIcon;
  colorClass?: string;
  bgClass?: string;
}

export function KpiCard({
  title,
  rawValue,
  prefix = "",
  suffix = "",
  change,
  isPositive,
  icon: Icon,
}: KpiCardProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 1200; // 1.2s smooth count-up

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Ease-out expo curve for crisp deceleration
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplayValue(Math.floor(easeOut * rawValue));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setDisplayValue(rawValue);
      }
    };

    const animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [rawValue]);

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-card p-3 sm:p-4 border-none admin-card cursor-default flex flex-col justify-between h-full transition-shadow">
      {/* ── MOBILE VIEW ONLY: Clean Compact Vertical Hierarchy ── */}
      <div className="flex sm:hidden flex-col justify-between h-full space-y-1.5">
        {/* Row 1: Title */}
        <p className="text-[11px] font-medium text-muted-foreground leading-tight line-clamp-1">
          {title}
        </p>

        {/* Row 2: Hero Number */}
        <div className="text-xl font-bold tracking-tight text-foreground leading-none tabular-nums">
          {prefix}
          {displayValue.toLocaleString()}
          {suffix}
        </div>

        {/* Row 3: Bottom Row with Change Badge + Micro Icon */}
        <div className="flex items-center justify-between gap-1.5 pt-1">
          <span
            className={cn(
              "inline-flex items-center font-semibold px-1.5 py-0.5 rounded-md text-[10px] whitespace-nowrap min-w-0 max-w-[130px] truncate",
              isPositive
                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
            )}
          >
            {isPositive ? (
              <ArrowUpRight className="h-3 w-3 mr-0.5 shrink-0" />
            ) : (
              <ArrowDownRight className="h-3 w-3 mr-0.5 shrink-0" />
            )}
            <span className="truncate">{change}</span>
          </span>

          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-muted/60 text-muted-foreground shrink-0">
            <Icon className="h-3 w-3" />
          </div>
        </div>
      </div>

      {/* ── DESKTOP VIEW: Compact KPI Layout ── */}
      <div className="hidden sm:block">
        {/* Top row: Label + Icon */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-muted-foreground">
            {title}
          </span>
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-muted/60 text-muted-foreground">
            <Icon className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* Hero Number + Change chip */}
        <div className="space-y-1.5">
          <div className="text-2xl lg:text-[26px] font-bold tracking-tight text-foreground leading-none tabular-nums">
            {prefix}
            {displayValue.toLocaleString()}
            {suffix}
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <span
              className={cn(
                "inline-flex items-center font-semibold px-1.5 py-0.5 rounded-md text-[10.5px]",
                isPositive
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
              )}
            >
              {isPositive ? (
                <ArrowUpRight className="h-3 w-3 mr-0.5" />
              ) : (
                <ArrowDownRight className="h-3 w-3 mr-0.5" />
              )}
              {change}
            </span>
            <span className="text-muted-foreground text-[11px]">vs last period</span>
          </div>
        </div>
      </div>
    </div>
  );
}
