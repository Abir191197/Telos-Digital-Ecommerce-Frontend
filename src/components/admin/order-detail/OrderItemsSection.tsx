import React from "react";
import Image from "next/image";
import { Package } from "lucide-react";
import { Order } from "@/types/order.types";

interface OrderItemsSectionProps {
  order: Order;
}

export function OrderItemsSection({ order }: OrderItemsSectionProps) {
  const totalUnits = order.items.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-amber-500" />
          <h2 className="text-sm font-bold text-foreground">
            Purchased Items ({order.items.length})
          </h2>
        </div>
        <span className="text-[11px] font-medium text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-md tabular-nums">
          {totalUnits} {totalUnits === 1 ? "unit" : "units"}
        </span>
      </div>

      {/* Product List */}
      <div className="space-y-2.5">
        {order.items.map((item) => (
          <div
            key={item.id}
            className="rounded-xl bg-muted/30 p-2.5 sm:p-3 flex items-center gap-3"
          >
            <div className="relative h-14 w-14 shrink-0 rounded-lg overflow-hidden bg-muted">
              <Image
                src={item.productThumbnail}
                alt={item.productName}
                fill
                className="object-cover"
                sizes="56px"
              />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="text-xs sm:text-[13px] font-semibold text-foreground line-clamp-1">
                {item.productName}
              </h3>
              <div className="flex items-center flex-wrap gap-1.5 mt-1 text-[11px] text-muted-foreground">
                {item.variantName && (
                  <span className="px-1.5 py-0.5 rounded bg-muted/80 text-foreground font-medium">
                    {item.variantName}
                  </span>
                )}
                <span className="font-mono tabular-nums">
                  {item.quantity} &times; ৳{item.unitPrice.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="text-right font-mono shrink-0 pl-2 tabular-nums">
              <p className="text-xs sm:text-sm font-bold text-foreground">
                ৳{item.subtotal.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Price Breakdown */}
      <div className="rounded-xl bg-muted/30 p-3.5 space-y-2 text-xs">
        <div className="flex justify-between text-muted-foreground">
          <span>Subtotal ({order.items.length} items)</span>
          <span className="font-mono font-semibold text-foreground tabular-nums">
            ৳{order.subtotal.toLocaleString()}
          </span>
        </div>
        {order.deliveryFee !== undefined && (
          <div className="flex justify-between text-muted-foreground">
            <span>Shipping Fee</span>
            <span className="font-mono font-semibold text-foreground tabular-nums">
              {order.deliveryFee === 0
                ? "Free"
                : `৳${order.deliveryFee.toLocaleString()}`}
            </span>
          </div>
        )}
        {order.discount !== undefined && order.discount > 0 && (
          <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium">
            <span>Discount</span>
            <span className="font-mono font-semibold tabular-nums">
              -৳{order.discount.toLocaleString()}
            </span>
          </div>
        )}
        <div className="pt-2 border-t border-border/50 flex justify-between items-baseline text-sm font-bold text-foreground">
          <span>Grand Total</span>
          <span className="font-mono text-base text-amber-600 dark:text-amber-400 tabular-nums">
            ৳{order.total.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
