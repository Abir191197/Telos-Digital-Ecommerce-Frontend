import React from "react";
import { User, Phone, MapPin, CreditCard, Truck, Send } from "lucide-react";
import { cn } from "@/lib/utils";
import { Order } from "@/types/order.types";

interface OrderSidebarSectionProps {
  order: Order;
  courierNameInput: string;
  setCourierNameInput: (val: string) => void;
  trackingNumberInput: string;
  setTrackingNumberInput: (val: string) => void;
  onAssignTracking: (e: React.FormEvent) => void;
}

export function OrderSidebarSection({
  order,
  courierNameInput,
  setCourierNameInput,
  trackingNumberInput,
  setTrackingNumberInput,
  onAssignTracking,
}: OrderSidebarSectionProps) {
  return (
    <div className="space-y-4">
      {/* Customer & Shipping */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-amber-500" />
            <h2 className="text-sm font-bold text-foreground">Customer</h2>
          </div>
          <span
            className={cn(
              "px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase",
              order.shippingAddress?.zone === "inside-dhaka"
                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                : "bg-blue-500/10 text-blue-600 dark:text-blue-400"
            )}
          >
            {order.shippingAddress?.zone === "inside-dhaka"
              ? "Dhaka Metro"
              : "Outside Dhaka"}
          </span>
        </div>

        <div className="rounded-xl bg-muted/30 p-3.5 space-y-2.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-foreground text-[13px] truncate">
              {order.shippingAddress?.name}
            </span>
            {order.shippingAddress?.phone && (
              <a
                href={`tel:${order.shippingAddress.phone}`}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-600 dark:text-amber-400 font-semibold text-[11px] shrink-0 transition-colors"
              >
                <Phone className="h-3 w-3" />
                <span className="font-mono">{order.shippingAddress.phone}</span>
              </a>
            )}
          </div>

          <div className="flex items-start gap-2 pt-2 border-t border-border/40 text-muted-foreground leading-relaxed text-[11.5px]">
            <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5" />
            <span>
              {order.shippingAddress?.street}
              {order.shippingAddress?.area && `, ${order.shippingAddress.area}`}
              {order.shippingAddress?.city && `, ${order.shippingAddress.city}`}
              {order.shippingAddress?.postalCode &&
                ` - ${order.shippingAddress.postalCode}`}
            </span>
          </div>
        </div>
      </div>

      {/* Payment Summary */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <CreditCard className="h-4 w-4 text-amber-500" />
          <h2 className="text-sm font-bold text-foreground">Payment</h2>
        </div>

        <div className="rounded-xl bg-muted/30 px-3.5 py-2.5 text-xs flex items-center justify-between gap-2">
          <span className="font-mono font-semibold text-foreground uppercase">
            {order.paymentMethod === "cod" ? "COD" : order.paymentMethod}
          </span>
          <span
            className={cn(
              "px-2 py-0.5 rounded-md text-[10px] font-bold uppercase",
              order.paymentStatus === "paid"
                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                : "bg-amber-500/15 text-amber-600 dark:text-amber-400"
            )}
          >
            {order.paymentStatus}
          </span>
        </div>
      </div>

      {/* Courier & Tracking */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="h-4 w-4 text-blue-500" />
            <h2 className="text-sm font-bold text-foreground">
              Courier &amp; Tracking
            </h2>
          </div>
          <span
            className={cn(
              "text-[10px] font-semibold px-2 py-0.5 rounded-md",
              order.courierName
                ? "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10"
                : "text-amber-600 dark:text-amber-400 bg-amber-500/10"
            )}
          >
            {order.courierName ? "Assigned" : "Unassigned"}
          </span>
        </div>

        <div className="rounded-xl bg-muted/30 p-3.5 space-y-3">
          {order.courierName && (
            <div className="pb-2.5 border-b border-border/40 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Courier</span>
                <span className="font-semibold text-foreground">
                  {order.courierName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tracking #</span>
                <span className="font-mono font-semibold text-foreground">
                  {order.trackingNumber}
                </span>
              </div>
            </div>
          )}

          <form onSubmit={onAssignTracking} className="space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <select
                value={courierNameInput}
                onChange={(e) => setCourierNameInput(e.target.value)}
                aria-label="Select Courier"
                className="h-9 w-full rounded-lg bg-background border border-border/60 px-2.5 text-xs font-medium text-foreground focus:outline-none focus:border-amber-500 cursor-pointer"
              >
                <option value="Steadfast Courier">Steadfast Courier</option>
                <option value="Pathao Courier">Pathao Courier</option>
                <option value="RedX Logistics">RedX Logistics</option>
                <option value="eCourier">eCourier Bangladesh</option>
                <option value="Paperfly">Paperfly Delivery</option>
              </select>

              <input
                type="text"
                required
                placeholder="Tracking # (e.g. STE-123)"
                value={trackingNumberInput}
                onChange={(e) => setTrackingNumberInput(e.target.value)}
                className="h-9 w-full rounded-lg bg-background border border-border/60 px-2.5 text-xs font-mono font-medium text-foreground focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              className="w-full h-9 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold text-xs active:scale-[0.99] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Save Tracking</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
