"use client";

import React from "react";

export function ReviewsTabSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-6 animate-pulse">
      {/* ── 1. Top Header & Segmented Pill Controls ── */}
      <div className="space-y-4">
        <div className="hidden sm:block space-y-1.5 border-b border-border/50 pb-4">
          <div className="h-5 w-36 rounded-md bg-muted/70" />
          <div className="h-3.5 w-64 rounded bg-muted/40" />
        </div>

        {/* 2-State Pill Skeleton */}
        <div className="inline-flex items-center gap-1.5 bg-card p-1 sm:p-1.5 rounded-2xl storefront-surface">
          <div className="h-8 w-28 rounded-xl bg-muted/60" />
          <div className="h-8 w-24 rounded-xl bg-muted/40" />
        </div>
      </div>

      {/* ── 2. Review Cards List Skeleton ── */}
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-2xl border-none storefront-surface bg-card p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            {/* Product Thumbnail & Core Info */}
            <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
              <div className="h-16 w-16 sm:h-18 sm:w-18 shrink-0 rounded-2xl bg-muted/60" />
              <div className="space-y-2 min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <div className="h-4 w-28 rounded bg-amber-500/20" />
                  <div className="h-3 w-20 rounded bg-muted/40" />
                </div>
                <div className="h-4 w-48 sm:w-64 rounded bg-muted/70" />
                <div className="h-3 w-56 rounded bg-muted/40" />
              </div>
            </div>

            {/* Action button skeleton */}
            <div className="self-stretch sm:self-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-border/40">
              <div className="h-9 w-28 rounded-xl bg-muted/60" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
