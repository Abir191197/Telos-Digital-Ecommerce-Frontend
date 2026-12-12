"use client";

import React from "react";
import { ShieldCheck, Edit3, Package, Truck, Heart, ArrowUpRight } from "lucide-react";
import type { CustomerUser } from "@/stores";
import type { AccountTabKey } from "../accountNavData";

interface OverviewProfileCardProps {
  user: CustomerUser;
  totalOrders: number;
  activeShipments: number;
  wishlistCount: number;
  onEditProfile: () => void;
  onSelectTab: (tab: AccountTabKey) => void;
}

export function OverviewProfileCard({
  user,
  totalOrders,
  activeShipments,
  wishlistCount,
  onEditProfile,
  onSelectTab,
}: OverviewProfileCardProps) {
  const firstName = user.name.trim().split(/\s+/)[0] || user.name;

  const kpis: {
    label: string;
    mobileLabel: string;
    value: number;
    icon: React.ComponentType<{ className?: string }>;
    tab: AccountTabKey;
    highlight?: boolean;
  }[] = [
    {
      label: "Total Orders",
      mobileLabel: "Orders",
      value: totalOrders,
      icon: Package,
      tab: "orders",
    },
    {
      label: "In Transit",
      mobileLabel: "In Transit",
      value: activeShipments,
      icon: Truck,
      tab: "tracking",
      highlight: activeShipments > 0,
    },
    {
      label: "Wishlist",
      mobileLabel: "Wishlist",
      value: wishlistCount,
      icon: Heart,
      tab: "wishlist",
    },
  ];

  return (
    <div className="order-1 space-y-4">
      {/* Clean Borderless Tab Header (matches all other dashboard tabs) */}
      <div className="flex items-start sm:items-center justify-between gap-3 border-b border-border/50 pb-4">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-foreground leading-tight truncate">
              Welcome back, {firstName}
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
              <ShieldCheck className="h-3 w-3 shrink-0" />
              <span>Verified</span>
            </span>
          </div>
          <p className="text-xs text-muted-foreground truncate tabular-nums">
            {user.email}
            {user.phone ? ` · ${user.phone}` : ""}
          </p>
        </div>

        <button
          type="button"
          onClick={onEditProfile}
          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-border bg-card hover:bg-muted/60 px-3 sm:px-4 text-xs font-semibold text-foreground transition-colors cursor-pointer shrink-0 whitespace-nowrap"
        >
          <Edit3 className="h-3.5 w-3.5 text-muted-foreground" />
          <span>
            Edit<span className="hidden sm:inline"> Profile</span>
          </span>
        </button>
      </div>

      {/* 3 Slim Horizontal Stat Cards */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.label}
              type="button"
              onClick={() => onSelectTab(kpi.tab)}
              className="group rounded-2xl bg-card p-3 sm:p-4 storefront-card text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 min-w-0">
                <div
                  className={
                    kpi.highlight
                      ? "flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-400"
                      : "flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-foreground group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors"
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" />
                </div>

                <div className="min-w-0">
                  <p className="text-base sm:text-xl font-extrabold tracking-tight text-foreground leading-none tabular-nums">
                    {kpi.value}
                  </p>
                  <p className="mt-1 text-[11px] sm:text-xs font-medium text-muted-foreground truncate">
                    <span className="sm:hidden">{kpi.mobileLabel}</span>
                    <span className="hidden sm:inline">{kpi.label}</span>
                  </p>
                </div>
              </div>

              <ArrowUpRight className="hidden sm:block h-4 w-4 text-muted-foreground group-hover:text-amber-700 dark:group-hover:text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
