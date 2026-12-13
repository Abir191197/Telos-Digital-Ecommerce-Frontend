"use client";

import React from "react";

export function CategoriesPageSkeleton() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-6 sm:pt-8 pb-20 animate-pulse">
      {/* ── Search & Filter Tabs Header Skeleton ── */}
      <div className="container mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border/40">
          {/* Filter Pills */}
          <div className="hidden md:flex items-center gap-2">
            <div className="h-9 w-16 rounded-full bg-amber-500/20" />
            <div className="h-9 w-28 rounded-full bg-muted/50" />
            <div className="h-9 w-24 rounded-full bg-muted/50" />
            <div className="h-9 w-28 rounded-full bg-muted/50" />
            <div className="h-9 w-24 rounded-full bg-muted/50" />
          </div>

          {/* Search Box (h-9 crisp hairline input) */}
          <div className="h-9 w-full md:w-64 rounded-full border border-border/80 bg-card/90 shrink-0" />
        </div>

        {/* Count Row Skeleton */}
        <div className="mt-3 flex items-center justify-between">
          <div className="h-3.5 w-40 rounded bg-muted/50" />
        </div>
      </div>

      {/* ── Category Cards Grid Skeleton (10 cards matching CategoryCardItem) ── */}
      <div className="container">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col overflow-hidden rounded-3xl bg-card storefront-surface"
            >
              {/* Image banner placeholder with top-left icon badge */}
              <div className="relative h-32 sm:h-36 w-full bg-secondary/70 border-b border-border/50">
                <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 h-7 w-7 sm:h-8 sm:w-8 rounded-xl bg-card/85" />
              </div>

              {/* Compact card body: title + count + circle arrow */}
              <div className="flex flex-col gap-2.5 p-3 sm:p-4">
                <div className="h-4 w-3/4 rounded bg-secondary" />
                <div className="flex items-center justify-between">
                  <div className="h-3 w-16 rounded bg-secondary/80" />
                  <div className="h-7 w-7 rounded-full bg-secondary" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
