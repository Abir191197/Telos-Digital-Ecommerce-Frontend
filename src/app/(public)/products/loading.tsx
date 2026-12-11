import { CatalogGridSkeleton } from "@/components/catalog";

export default function ProductsLoading() {
  return (
    <div className="container px-3 sm:px-6 py-6 sm:py-8 space-y-6 animate-pulse">
      {/* Page Header + Full-Width Toolbar Skeleton */}
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="h-8 w-56 rounded-xl bg-muted/70" />
          <div className="h-4 w-96 max-w-full rounded-lg bg-muted/50" />
        </div>

        {/* Full-Width Controls Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border/50">
          <div className="h-4 w-44 rounded bg-muted/60" />
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-36 rounded-xl bg-muted/60" />
            <div className="hidden sm:block h-9 w-[68px] rounded-xl bg-muted/60" />
          </div>
        </div>
      </div>

      {/* Flush Two-Column Layout Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sidebar skeleton */}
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
          </div>
        </div>

        {/* Grid skeleton */}
        <div className="lg:col-span-9">
          <CatalogGridSkeleton count={8} />
        </div>
      </div>
    </div>
  );
}
