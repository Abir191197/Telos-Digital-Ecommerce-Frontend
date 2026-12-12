import React from "react";
import { cn } from "@/lib/utils";

interface FlashCountdownTimerProps {
  hours: number;
  minutes: number;
  seconds: number;
  label?: string;
  className?: string;
}

/** Segmented HH:MM:SS flash-deal countdown matching the storefront home header ticker. */
export function FlashCountdownTimer({
  hours,
  minutes,
  seconds,
  label = "Ends in",
  className,
}: FlashCountdownTimerProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-xl bg-muted/60 dark:bg-zinc-900/90 border border-border/70 px-2.5 py-1 text-xs",
        className,
      )}
    >
      <span className="text-[11px] font-medium text-muted-foreground">
        {label}
      </span>
      <div className="flex items-center gap-1 font-mono font-semibold tabular-nums text-[11px]">
        <span className="rounded bg-[#18181b] text-white dark:bg-zinc-800 px-1.5 py-0.5">
          {String(hours).padStart(2, "0")}
        </span>
        <span className="text-muted-foreground">:</span>
        <span className="rounded bg-[#18181b] text-white dark:bg-zinc-800 px-1.5 py-0.5">
          {String(minutes).padStart(2, "0")}
        </span>
        <span className="text-muted-foreground">:</span>
        <span className="rounded bg-amber-500 text-zinc-950 px-1.5 py-0.5 font-bold">
          {String(seconds).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
