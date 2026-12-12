"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, Truck, AlertCircle, Clock, Package, ArrowRight } from "lucide-react";
import { ROUTES } from "@/constants";
import type { CustomerUser } from "@/stores";
import type { Order, OrderStatus } from "@/types/order.types";
import type { AccountTabKey } from "../accountNavData";
import { OverviewProfileCard } from "./OverviewProfileCard";
import { OverviewActiveOrderCard } from "./OverviewActiveOrderCard";
import { OverviewQuickCardsGrid } from "./OverviewQuickCardsGrid";

interface OverviewTabProps {
  user: CustomerUser;
  orders: Order[];
  wishlistCount?: number;
  isLoadingOrders?: boolean;
  onSelectTab: (tab: AccountTabKey, extraParams?: Record<string, string>) => void;
}

export function OverviewTab({
  user,
  orders,
  wishlistCount = 0,
  isLoadingOrders = false,
  onSelectTab,
}: OverviewTabProps) {
  const activeShipmentsCount = orders.filter(
    (o) => o.status === "pending" || o.status === "processing" || o.status === "shipped"
  ).length;
  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case "delivered":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-3 w-3" />
            Delivered
          </span>
        );
      case "shipped":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-500/25 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-400">
            <Truck className="h-3 w-3" />
            In Transit
          </span>
        );
      case "cancelled":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-red-500/10 border border-red-500/25 px-2 py-0.5 text-[10px] font-semibold text-red-700 dark:text-red-400">
            <AlertCircle className="h-3 w-3" />
            Cancelled
          </span>
        );
      case "pending":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-muted border border-border/70 px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">
            <Clock className="h-3 w-3" />
            Pending
          </span>
        );
      case "processing":
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 border border-blue-500/25 px-2 py-0.5 text-[10px] font-semibold text-blue-700 dark:text-blue-400">
            <Clock className="h-3 w-3" />
            Processing
          </span>
        );
    }
  };

  return (
    <div className="flex flex-col space-y-6">
      {/* Member Command Hero Card */}
      <OverviewProfileCard
        user={user}
        totalOrders={orders.length}
        activeShipments={activeShipmentsCount}
        wishlistCount={wishlistCount}
        onEditProfile={() => onSelectTab("profile")}
        onSelectTab={(tab) => onSelectTab(tab)}
      />

      {/* Latest Active Order Tracking or Clean Empty Order State */}
      {orders[0] ? (
        <OverviewActiveOrderCard
          order={orders[0]}
          getStatusBadge={getStatusBadge}
          onSelectTab={onSelectTab}
          totalOrdersCount={orders.length}
        />
      ) : (
        <div className="order-2 rounded-2xl bg-card p-6 sm:p-8 storefront-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary text-amber-700 dark:text-amber-400">
              <Package className="h-5 w-5" />
            </div>
            <div className="space-y-1 min-w-0">
              <h3 className="text-sm sm:text-base font-bold text-foreground tracking-tight">
                No active orders yet
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-md">
                Explore authentic electronics backed by official Bangladesh manufacturer warranty and express courier tracking.
              </p>
            </div>
          </div>

          <Link
            href={ROUTES.PRODUCTS}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 px-6 text-xs font-bold transition-colors self-start sm:self-auto shrink-0 whitespace-nowrap"
          >
            <span>Explore Catalog</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {/* Primary Delivery Address & Saved Payment Method */}
      <OverviewQuickCardsGrid
        user={user}
        onSelectTab={onSelectTab}
      />
    </div>
  );
}
