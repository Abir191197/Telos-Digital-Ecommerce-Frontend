"use client";

import React from "react";
import Link from "next/link";
import { Phone, MapPin, Truck, Eye, Printer } from "lucide-react";
import { cn } from "@/lib/utils";
import { OrderListItem, OrderStatus, OrderSource } from "@/types/order.types";

interface OrderCardItemProps {
  order: OrderListItem;
  getStatusBadge: (status: OrderStatus) => React.ReactNode;
  onPrintInvoice: (order: OrderListItem) => void;
}

function SourceBadge({ source }: { source?: OrderSource }) {
  const config = {
    WEBSITE: { label: "Website", className: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20" },
    FACEBOOK: { label: "Facebook", className: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20" },
    PHONE: { label: "Phone", className: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20" },
    ADMIN: { label: "Admin", className: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20" },
  } as const;
  const s = source || "WEBSITE";
  const c = config[s] || config.WEBSITE;
  return (
    <span className={cn("px-2 py-0.5 rounded text-[10px] font-bold border tracking-wider", c.className)}>
      {c.label}
    </span>
  );
}

export function OrderCardItem({ order, getStatusBadge, onPrintInvoice }: OrderCardItemProps) {
  const statusAccents: Record<OrderStatus, { bar: string }> = {
    delivered: { bar: "bg-emerald-500" },
    shipped: { bar: "bg-blue-500" },
    processing: { bar: "bg-amber-500" },
    pending: { bar: "bg-zinc-400 dark:bg-zinc-600" },
    cancelled: { bar: "bg-rose-500" },
  };
  const accent = statusAccents[order.status] || statusAccents.pending;
  const items = `${order.itemCount} ${order.itemCount === 1 ? "item" : "items"}`;

  return (
    <Link href={`/dashboard/orders/${order.orderNumber}`} className="group relative admin-card rounded-2xl bg-card p-3.5 sm:p-4 border-none flex flex-col justify-between gap-2.5 cursor-pointer active:scale-[0.99]">
      <div className={cn("absolute top-4 left-0 w-1 h-6 rounded-r-full transition-[height] duration-200 group-hover:h-9", accent.bar)} />
      <div className="flex items-center justify-between gap-2 pl-2">
        <div className="flex items-baseline gap-2">
          <span className="font-mono font-bold text-sm text-foreground tracking-tight tabular-nums">#{order.orderNumber}</span>
          <span className="text-[10.5px] font-medium text-muted-foreground">{new Date(order.createdAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}</span>
          {order.source && <SourceBadge source={order.source} />}
        </div>
        <div onClick={(event) => event.preventDefault()}>{getStatusBadge(order.status)}</div>
      </div>
      <div className="p-2.5 rounded-xl bg-muted/30 space-y-1">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold text-foreground">{order.shippingAddress.name}</p>
          <span className="text-[10px] font-medium text-muted-foreground bg-muted/60 px-1.5 py-0.5 rounded">{order.shippingAddress.city}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Phone className="h-3 w-3 shrink-0" />
          <span className="font-mono tabular-nums">{order.shippingAddress.phone}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground truncate">
          <MapPin className="h-3 w-3 shrink-0" />
          <span className="truncate">{order.shippingAddress.street}</span>
        </div>
      </div>
      <div className="flex items-center justify-between rounded-xl bg-muted/20 px-3 py-2">
        <span className="text-xs font-semibold text-foreground">{items}</span>
        <span className="font-mono font-bold text-sm text-foreground tabular-nums">৳{order.total.toLocaleString()}</span>
      </div>
      <div className="flex items-center justify-between pt-2 border-t border-border/30 text-[11px]">
        <div className="flex items-center gap-1.5 truncate">
          <Truck className="h-3 w-3 text-muted-foreground shrink-0" />
          <span className="text-muted-foreground">Courier: </span>
          <strong className="text-foreground font-semibold truncate max-w-25">{order.courierName || "Unassigned"}</strong>
        </div>
        <span className={cn("px-2 py-0.5 rounded-md font-semibold uppercase text-[10px]", order.paymentStatus === "paid" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-amber-500/10 text-amber-600 dark:text-amber-400")}>
          {order.paymentMethod.toUpperCase()} · {order.paymentStatus}
        </span>
      </div>
      <div className="flex items-center gap-2 pt-0.5">
        <span className="flex-1 py-1.5 px-3 rounded-xl bg-foreground text-background text-xs font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5">
          <Eye className="h-3.5 w-3.5" /><span>Details</span>
        </span>
        <button type="button" onClick={(event) => { event.preventDefault(); event.stopPropagation(); onPrintInvoice(order); }} className="p-1.5 rounded-xl bg-muted/60 text-foreground hover:bg-muted transition-colors cursor-pointer" title="Print Invoice">
          <Printer className="h-4 w-4" />
        </button>
      </div>
    </Link>
  );
}
