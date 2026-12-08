import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Truck,
  AlertCircle,
  ChevronDown,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Order, OrderStatus } from "@/types/order.types";

interface OrderStatusDropdownProps {
  order: Order;
  onStatusChange: (newStatus: OrderStatus) => void;
  getStatusBadge: (status: OrderStatus) => React.ReactNode;
}

const STATUS_ITEMS = [
  { value: "pending", label: "Confirmed / Pending", icon: CheckCircle2, color: "text-zinc-400" },
  { value: "processing", label: "Processing", icon: Clock, color: "text-amber-500" },
  { value: "shipped", label: "Shipped", icon: Truck, color: "text-blue-500" },
  { value: "delivered", label: "Delivered", icon: CheckCircle2, color: "text-emerald-500" },
  { value: "cancelled", label: "Cancelled", icon: AlertCircle, color: "text-rose-500" },
] as const;

export function OrderStatusDropdown({
  order,
  onStatusChange,
  getStatusBadge,
}: OrderStatusDropdownProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="h-9 px-3 rounded-xl bg-card border-none admin-surface hover:bg-muted/50 text-xs font-semibold text-foreground transition-colors flex items-center gap-2 cursor-pointer active:scale-95"
      >
        <span className="text-muted-foreground hidden sm:inline">Status:</span>
        <span className="flex items-center gap-1.5">{getStatusBadge(order.status)}</span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-muted-foreground transition-transform duration-150",
            open && "rotate-180 text-foreground"
          )}
        />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 sm:left-0 sm:right-auto top-full mt-2 z-50 w-56 rounded-2xl bg-card/95 backdrop-blur-xl border border-border/60 shadow-xl p-1.5 space-y-0.5 animate-in fade-in slide-in-from-top-2 duration-150">
            <p className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Update Status
            </p>
            {STATUS_ITEMS.map((item) => {
              const Icon = item.icon;
              const isCurrent = order.status === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => {
                    onStatusChange(item.value);
                    setOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-xs font-semibold transition-colors text-left cursor-pointer",
                    isCurrent
                      ? "bg-amber-500/15 text-amber-600 dark:text-amber-400 font-bold"
                      : "hover:bg-muted text-foreground"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <Icon className={cn("h-3.5 w-3.5", item.color)} />
                    <span>{item.label}</span>
                  </div>
                  {isCurrent && <Check className="h-3.5 w-3.5 text-amber-500" />}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
