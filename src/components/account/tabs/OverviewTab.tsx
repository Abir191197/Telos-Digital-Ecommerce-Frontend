"use client";

import React from "react";
import { CheckCircle2, Truck, AlertCircle, Clock } from "lucide-react";
import type { CustomerUser } from "@/stores";
import type { Order, OrderStatus } from "@/types/order.types";
import type { AccountTabKey } from "../accountNavData";
import { OverviewProfileCard } from "./OverviewProfileCard";
import { OverviewActiveOrderCard } from "./OverviewActiveOrderCard";
import { OverviewQuickCardsGrid } from "./OverviewQuickCardsGrid";

interface OverviewTabProps {
  user: CustomerUser;
  orders: Order[];
  isLoadingOrders?: boolean;
  onSelectTab: (tab: AccountTabKey, extraParams?: Record<string, string>) => void;
}

export function OverviewTab({
  user,
  orders,
  isLoadingOrders = false,
  onSelectTab,
}: OverviewTabProps) {
  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case "delivered":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-3 w-3" />
            Delivered
          </span>
        );
      case "shipped":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-500/25 px-2.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-400">
            <Truck className="h-3 w-3" />
            In Transit
          </span>
        );
      case "cancelled":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/10 border border-rose-500/25 px-2.5 py-0.5 text-[10px] font-semibold text-rose-700 dark:text-rose-400">
            <AlertCircle className="h-3 w-3" />
            Cancelled
          </span>
        );
      case "pending":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-muted border border-border/70 px-2.5 py-0.5 text-[10px] font-semibold text-muted-foreground">
            <Clock className="h-3 w-3" />
            Pending
          </span>
        );
      case "processing":
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 border border-blue-500/25 px-2.5 py-0.5 text-[10px] font-semibold text-blue-700 dark:text-blue-400">
            <Clock className="h-3 w-3" />
            Processing
          </span>
        );
    }
  };

  return (
    <div className="flex flex-col space-y-6">
      {/* Profile Details Hero Card */}
      <OverviewProfileCard
        user={user}
        onEditProfile={() => onSelectTab("profile")}
      />

      {/* Latest Active Order Tracking */}
      {orders[0] && (
        <OverviewActiveOrderCard
          order={orders[0]}
          getStatusBadge={getStatusBadge}
          onSelectTab={onSelectTab}
          totalOrdersCount={orders.length}
        />
      )}

      {/* Primary Delivery Address & Saved Payment Method */}
      <OverviewQuickCardsGrid
        user={user}
        onSelectTab={onSelectTab}
      />
    </div>
  );
}
