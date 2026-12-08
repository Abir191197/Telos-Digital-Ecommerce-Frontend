"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, PackageCheck, AlertOctagon, ChevronRight, Zap } from "lucide-react";
import { useGetActionCenterQuery } from "@/services/api/dashboard/dashboardApi";
import { cn } from "@/lib/utils";

export function ActionCenterCard() {
  const { data: response, isLoading } = useGetActionCenterQuery();
  const metrics = response?.data;

  const unverifiedPayments = metrics?.unverifiedPayments ?? 0;
  const pendingDispatch = metrics?.pendingDispatch ?? 2;
  const lowStockCount = metrics?.lowStockCount ?? 0;

  const actions = [
    {
      title: "MFS Payment Queue",
      count: unverifiedPayments,
      unit: "to verify",
      description: "bKash & Nagad TrxID payments awaiting approval",
      href: "/payments",
      icon: ShieldAlert,
      color: "bg-primary/10 text-amber-600 dark:text-amber-400",
      badgeColor: unverifiedPayments > 0 ? "bg-amber-500/15 text-amber-600 dark:text-amber-400" : "bg-muted text-muted-foreground",
    },
    {
      title: "Dispatch Queue",
      count: pendingDispatch,
      unit: "ready to ship",
      description: "Orders awaiting courier parcel handover",
      href: "/dashboard/orders?status=pending",
      icon: PackageCheck,
      color: "bg-primary/10 text-amber-600 dark:text-amber-400",
      badgeColor: pendingDispatch > 0 ? "bg-amber-500/15 text-amber-600 dark:text-amber-400" : "bg-muted text-muted-foreground",
    },
    {
      title: "Critical Stockouts",
      count: lowStockCount,
      unit: "items low",
      description: "Catalog products below replenishment limit",
      href: "/dashboard/products",
      icon: AlertOctagon,
      color: "bg-primary/10 text-amber-600 dark:text-amber-400",
      badgeColor: lowStockCount > 0 ? "bg-rose-500/15 text-rose-600 dark:text-rose-400" : "bg-muted text-muted-foreground",
    },
  ];

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-card p-4 sm:p-5 border-none admin-card">
      <div className="flex items-center justify-between pb-3 border-b border-border/40">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-amber-600 dark:text-amber-400">
            <Zap className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-foreground tracking-tight">
              Action Center
            </h3>
            <p className="text-[11px] text-muted-foreground">Immediate operational bottlenecks requiring store attention</p>
          </div>
        </div>
        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-amber-600 dark:text-amber-400">
          Operations
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3">
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <Link
              key={act.title}
              href={act.href}
              className="flex items-center justify-between p-3 rounded-xl bg-muted/30 transition-colors hover:bg-muted/60"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl shrink-0", act.color)}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-foreground truncate">{act.title}</p>
                  <p className="text-[10px] text-muted-foreground truncate">{act.description}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 ml-2">
                <span className={cn("font-mono font-bold text-xs px-2 py-0.5 rounded-lg tabular-nums", act.badgeColor)}>
                  {act.count}
                </span>
                <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
