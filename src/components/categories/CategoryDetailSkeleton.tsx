"use client";

import React from "react";
import { CatalogGridSkeleton } from "@/components/catalog";

export function CategoryDetailSkeleton() {
  return (
    <div className="min-h-screen bg-background text-foreground pb-16 animate-pulse">
      {/* ── Breadcrumb Navigation Skeleton ── */}
      <div className="border-b border-border/60 bg-muted/20 py-3">
        <div className="container px-3 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="h-3 w-10 rounded bg-muted/60" />
            <div className="h-3 w-3 rounded bg-muted/40" />
            <div className="h-3 w-16 rounded bg-muted/60" />
            <div className="h-3 w-3 rounded bg-muted/40" />
            <div className="h-3 w-28 rounded bg-muted/70" />
          </div>
        </div>
      </div>

      <div className="container px-3 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* ── Category Title + Full-Width Toolbar Skeleton ── */}
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="h-8 w-64 max-w-full rounded-xl bg-muted/70" />
            <div className="h-4 w-96 max-w-full rounded-lg bg-muted/50" />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border/50">
            <div className="h-4 w-44 rounded bg-muted/60" />
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-36 rounded-xl bg-muted/60" />
              <div className="hidden sm:block h-9 w-[68px] rounded-xl bg-muted/60" />
            </div>
          </div>
        </div>

        {/* ── Flush Two-Column Catalog Skeleton (Sidebar + Product Grid) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Filter Sidebar Skeleton */}
          <div className="hidden lg:block lg:col-span-3">
            <div className="h-[460px] rounded-3xl bg-card p-5 space-y-5 storefront-surface">
              <div className="h-4 w-20 rounded bg-muted/70" />
              <div className="space-y-2.5 pt-2 border-t border-border/40">
                <div className="h-10 w-full rounded-2xl bg-muted/40" />
                <div className="h-10 w-full rounded-2xl bg-muted/40" />
              </div>
              <div className="space-y-2.5 pt-3 border-t border-border/40">
                <div className="h-3.5 w-28 rounded bg-muted/60" />
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-8 rounded-xl bg-muted/40" />
                  <div className="h-8 rounded-xl bg-muted/40" />
                </div>
              </div>
              <div className="space-y-2 pt-3 border-t border-border/40">
                <div className="h-3.5 w-24 rounded bg-muted/60" />
                <div className="space-y-1.5">
                  <div className="h-4 w-36 rounded bg-muted/30" />
                  <div className="h-4 w-32 rounded bg-muted/30" />
                  <div className="h-4 w-40 rounded bg-muted/30" />
                </div>
              </div>
            </div>
          </div>

          {/* Catalog Grid Skeleton */}
          <div className="lg:col-span-9">
            <CatalogGridSkeleton count={8} />
          </div>
        </div>
      </div>
    </div>
  );
}
