import React from "react";
import { CheckCircle2, Clock, Truck, Check, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Order, OrderStatus } from "@/types/order.types";

interface OrderDeliveryStepperProps {
  order: Order;
  onReopenOrder?: () => void;
}

export function OrderDeliveryStepper({ order, onReopenOrder }: OrderDeliveryStepperProps) {
  const steps = [
    {
      key: "pending" as const,
      label: "Confirmed",
      meta: new Date(order.createdAt).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
      }),
      icon: CheckCircle2,
    },
    {
      key: "processing" as const,
      label: "Processing",
      meta:
        order.status === "processing"
          ? "In QC"
          : order.status === "shipped" || order.status === "delivered"
          ? "Completed"
          : "Queued",
      icon: Clock,
    },
    {
      key: "shipped" as const,
      label: "Shipped",
      meta:
        order.status === "shipped" || order.status === "delivered"
          ? order.courierName || "Dispatched"
          : "Pending",
      icon: Truck,
    },
    {
      key: "delivered" as const,
      label: "Delivered",
      meta:
        order.status === "delivered"
          ? "Completed"
          : order.estimatedDelivery || "Est. 1-3d",
      icon: CheckCircle2,
    },
  ];

  const statusOrder: OrderStatus[] = ["pending", "processing", "shipped", "delivered"];
  const currentIdx = statusOrder.indexOf(order.status);

  return (
    <div className="space-y-2.5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
        {steps.map((step, idx) => {
          const isCurrent = order.status === step.key;
          const isCompleted = currentIdx > idx && order.status !== "cancelled";
          const StepIcon = step.icon;

          return (
            <div
              key={step.key}
              className={cn(
                "relative flex items-center gap-2.5 px-3 py-2 rounded-xl overflow-hidden transition-colors",
                isCurrent
                  ? "bg-amber-500/10"
                  : isCompleted
                  ? "bg-muted/40"
                  : "bg-muted/20 opacity-65"
              )}
            >
              <div
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                  isCurrent
                    ? "bg-amber-500 text-zinc-950"
                    : isCompleted
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {isCompleted ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <StepIcon className="h-3.5 w-3.5" />
                )}
              </div>

              <div className="min-w-0">
                <p
                  className={cn(
                    "text-xs font-semibold leading-tight truncate",
                    isCurrent
                      ? "text-amber-600 dark:text-amber-400"
                      : "text-foreground"
                  )}
                >
                  {step.label}
                </p>
                <p className="text-[10.5px] text-muted-foreground truncate">
                  {step.meta}
                </p>
              </div>

              {isCurrent && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500" />
              )}
            </div>
          );
        })}
      </div>

      {order.status === "cancelled" && (
        <div className="px-3 py-2 rounded-xl bg-rose-500/10 flex items-center justify-between gap-3 text-xs text-rose-600 dark:text-rose-400">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span className="font-semibold">Order cancelled.</span>
          </div>
          {onReopenOrder && (
            <button
              type="button"
              onClick={onReopenOrder}
              className="px-2.5 py-1 rounded-lg bg-card text-foreground text-[11px] font-semibold hover:bg-muted cursor-pointer"
            >
              Re-open
            </button>
          )}
        </div>
      )}
    </div>
  );
}
