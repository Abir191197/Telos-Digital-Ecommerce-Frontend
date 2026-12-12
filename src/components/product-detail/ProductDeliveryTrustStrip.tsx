"use client";

import React from "react";
import { Truck, RotateCcw, Award } from "lucide-react";

export function ProductDeliveryTrustStrip() {
  return (
    <div className="grid grid-cols-3 divide-x divide-border/50 rounded-2xl border border-border/60 bg-muted/20 py-3 px-2">
      <div className="flex items-center justify-center gap-2 px-2">
        <Truck className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
        <div className="min-w-0">
          <p className="font-semibold text-[11px] text-foreground leading-tight truncate">
            24–48h
          </p>
          <p className="text-[10px] text-muted-foreground truncate">Nationwide</p>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 px-2">
        <RotateCcw className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
        <div className="min-w-0">
          <p className="font-semibold text-[11px] text-foreground leading-tight truncate">
            7 Days
          </p>
          <p className="text-[10px] text-muted-foreground truncate">Easy swap</p>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 px-2">
        <Award className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
        <div className="min-w-0">
          <p className="font-semibold text-[11px] text-foreground leading-tight truncate">
            Official
          </p>
          <p className="text-[10px] text-muted-foreground truncate">Warranty</p>
        </div>
      </div>
    </div>
  );
}
