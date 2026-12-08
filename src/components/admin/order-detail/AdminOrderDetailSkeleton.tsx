import React from "react";

const Block = ({ className }: { className: string }) => (
  <div className={`rounded-lg bg-muted/60 ${className}`} />
);

export function AdminOrderDetailSkeleton() {
  return (
    <div
      className="w-full space-y-4 animate-pulse"
      aria-label="Loading order details"
      role="status"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Block className="h-9 w-9 shrink-0 rounded-xl" />
          <div className="space-y-1.5">
            <Block className="h-6 w-48" />
            <Block className="h-3.5 w-32" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Block className="h-9 w-36 rounded-xl" />
          <Block className="h-9 w-28 rounded-xl" />
        </div>
      </div>

      <div className="rounded-2xl bg-card border-none admin-surface overflow-hidden">
        <div className="px-4 py-3 sm:px-5 sm:py-3.5 border-b border-border/40 bg-muted/10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
            {[1, 2, 3, 4].map((item) => (
              <Block key={item} className="h-11 w-full rounded-xl" />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border/40">
          <div className="lg:col-span-7 p-4 sm:p-5 space-y-3">
            <div className="flex justify-between">
              <Block className="h-5 w-32" />
              <Block className="h-5 w-16" />
            </div>
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl bg-muted/25 p-3"
              >
                <Block className="h-14 w-14 shrink-0" />
                <div className="flex-1 space-y-2">
                  <Block className="h-4 w-3/4" />
                  <Block className="h-3 w-1/3" />
                </div>
                <Block className="h-4 w-16" />
              </div>
            ))}
            <Block className="h-24 w-full rounded-xl" />
          </div>

          <div className="lg:col-span-5 p-4 sm:p-5 space-y-4">
            <Block className="h-24 w-full rounded-xl" />
            <Block className="h-11 w-full rounded-xl" />
            <Block className="h-28 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
