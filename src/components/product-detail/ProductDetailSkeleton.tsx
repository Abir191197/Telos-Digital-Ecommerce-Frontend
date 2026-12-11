"use client";

import React from "react";

export function ProductDetailSkeleton() {
  return (
    <div className="min-h-screen bg-background text-foreground pb-20 animate-pulse">
      {/* 🧭 Breadcrumb Skeleton 🧭 */}
      <nav aria-label="Breadcrumb skeleton" className="border-b border-border/40 bg-muted/10 py-3">
        <div className="container px-3 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="h-3 w-10 rounded bg-muted/60" />
            <div className="h-3 w-3 rounded bg-muted/40" />
            <div className="h-3 w-14 rounded bg-muted/60" />
            <div className="h-3 w-3 rounded bg-muted/40" />
            <div className="h-3 w-20 rounded bg-muted/60" />
            <div className="h-3 w-3 rounded bg-muted/40" />
            <div className="h-3 w-36 rounded bg-muted/70" />
          </div>
        </div>
      </nav>

      {/* 🌟 Main Product Stage Skeleton 🌟 */}
      <div className="container px-3 sm:px-6 py-4 sm:py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-stretch">
          {/* Left Column: Media Gallery Skeleton (height synced with right column) */}
          <div className="lg:col-span-6">
            <div className="hidden lg:grid grid-cols-[72px_1fr] gap-4 h-full min-h-[380px]">
              <div className="flex flex-col gap-2.5">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="h-[72px] w-[72px] rounded-xl bg-muted/50 border border-border/60 shrink-0"
                  />
                ))}
              </div>
              <div className="w-full h-full min-h-[380px] rounded-2xl bg-card/60 border border-border/60" />
            </div>
            <div className="block lg:hidden aspect-[4/3] w-full rounded-2xl bg-card/60 border border-border/60" />
          </div>

          {/* Right Column: Flat Editorial Buying Hub Skeleton (6 cols on lg) */}
          <div className="lg:col-span-6 flex flex-col justify-start">
            {/* Top Identity Band */}
            <div className="space-y-2 pb-4 border-b border-border/60">
              <div className="flex items-center justify-between gap-3">
                <div className="h-3.5 w-24 rounded bg-amber-500/20" />
                <div className="flex items-center gap-1.5">
                  <div className="h-8 w-8 rounded-full bg-muted/50" />
                  <div className="h-8 w-8 rounded-full bg-muted/50" />
                </div>
              </div>
              <div className="h-8 w-11/12 rounded-xl bg-muted/80" />
              <div className="flex items-center justify-between gap-3 pt-1">
                <div className="h-4 w-44 rounded bg-amber-500/20" />
                <div className="h-7 w-24 rounded-full bg-muted/50" />
              </div>
            </div>

            {/* Price Row, Pills, Copy, Qty, 50/50 CTAs & Service Strip */}
            <div className="pt-4 space-y-4">
              <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-border/50">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-32 rounded-xl bg-muted/80" />
                  <div className="h-5 w-16 rounded bg-muted/40" />
                  <div className="h-5 w-16 rounded-full bg-zinc-900/20 dark:bg-amber-500/25" />
                </div>
                <div className="h-4 w-20 rounded bg-muted/40" />
              </div>

              <div className="space-y-2">
                <div className="h-3 w-24 rounded bg-muted/60" />
                <div className="flex flex-wrap gap-2">
                  <div className="h-8 w-24 rounded-full bg-muted/50" />
                  <div className="h-8 w-20 rounded-full bg-muted/50" />
                  <div className="h-8 w-24 rounded-full bg-muted/50" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="h-3.5 w-full rounded bg-muted/50" />
                <div className="h-3.5 w-11/12 rounded bg-muted/50" />
                <div className="h-3.5 w-3/4 rounded bg-muted/40" />
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <div className="h-5 w-28 rounded bg-muted/60" />
                <div className="h-9 w-36 rounded-xl bg-muted/50" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="h-11 rounded-xl bg-amber-500/30" />
                <div className="h-11 rounded-xl bg-muted/80" />
              </div>

              <div className="h-16 w-full rounded-2xl bg-card/65 border border-border/60" />
            </div>
          </div>
        </div>

        {/* 📄 Cardless 2-Col Details & Specifications Skeleton 📄 */}
        <div className="mt-14 pt-10 border-t border-border/60">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Narrative Column (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <div className="h-6 w-36 rounded-lg bg-muted/80" />
                <div className="h-3.5 w-full rounded bg-muted/50" />
                <div className="h-3.5 w-11/12 rounded bg-muted/50" />
                <div className="h-3.5 w-4/5 rounded bg-muted/50" />
              </div>
              <div className="space-y-2">
                <div className="h-4 w-32 rounded bg-muted/70" />
                <div className="h-3.5 w-2/3 rounded bg-muted/40" />
                <div className="h-3.5 w-3/4 rounded bg-muted/40" />
              </div>
              <div className="space-y-2 pt-2 border-t border-border/40">
                <div className="h-5 w-40 rounded-lg bg-muted/80" />
                <div className="h-3.5 w-full rounded bg-muted/50" />
                <div className="h-3.5 w-5/6 rounded bg-muted/40" />
              </div>
            </div>

            {/* Right Cardless Specs & Brand Column (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <div className="h-6 w-32 rounded-lg bg-muted/80" />
                <div className="divide-y divide-border/40">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center gap-4 py-2.5">
                      <div className="h-3.5 w-24 rounded bg-muted/50 shrink-0" />
                      <div className="h-3.5 w-36 rounded bg-muted/70" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-2 pt-2 border-t border-border/40">
                <div className="h-5 w-24 rounded bg-muted/80" />
                <div className="h-3.5 w-full rounded bg-muted/50" />
                <div className="h-3.5 w-5/6 rounded bg-muted/40" />
              </div>
            </div>
          </div>
        </div>

        {/* ⭐ Reviews Section Skeleton (Cardless Editorial Rows) ⭐ */}
        <div className="mt-14 pt-10 border-t border-border/60">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5">
            <div className="space-y-1.5">
              <div className="h-6 w-24 rounded-lg bg-muted/80" />
              <div className="h-4 w-44 rounded bg-amber-500/20" />
            </div>

            <div className="flex flex-wrap gap-2">
              <div className="h-8 w-32 rounded-full bg-muted/50" />
              <div className="h-8 w-24 rounded-full bg-muted/50" />
              <div className="h-8 w-32 rounded-full bg-muted/50" />
            </div>
          </div>

          <div className="border-t border-border/50 divide-y divide-border/50">
            {[...Array(2)].map((_, i) => (
              <div
                key={i}
                className="py-5 flex flex-col md:flex-row gap-4 md:gap-8 items-start"
              >
                <div className="w-full md:w-52 shrink-0 space-y-2">
                  <div className="flex items-center gap-2.5">
                    <div className="h-9 w-9 rounded-full bg-muted/70" />
                    <div className="h-3.5 w-24 rounded bg-muted/80" />
                  </div>
                  <div className="h-3.5 w-20 rounded bg-amber-500/20" />
                  <div className="h-3 w-16 rounded bg-muted/40" />
                </div>
                <div className="flex-1 w-full min-w-0 space-y-2">
                  <div className="h-4 w-56 rounded bg-muted/80" />
                  <div className="h-3.5 w-full rounded bg-muted/50" />
                  <div className="h-3.5 w-5/6 rounded bg-muted/50" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 📦 Related Products Skeleton 📦 */}
        <div className="mt-14 pt-10 border-t border-border/70 space-y-6">
          <div className="flex justify-between items-end">
            <div className="space-y-2">
              <div className="h-3 w-28 rounded bg-amber-500/20" />
              <div className="h-6 w-48 rounded-xl bg-muted/70" />
            </div>
            <div className="h-8 w-24 rounded-full bg-muted/40" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="flex flex-col rounded-2xl border border-border/60 bg-card overflow-hidden h-72 p-3 space-y-3"
              >
                <div className="aspect-square w-full rounded-xl bg-muted/50" />
                <div className="h-4 w-3/4 rounded bg-muted/60" />
                <div className="h-4 w-1/2 rounded bg-muted/40" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
