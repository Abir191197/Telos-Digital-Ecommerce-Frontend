export default function GlobalStorefrontLoading() {
  return (
    <div className="w-full space-y-8 sm:space-y-12 animate-pulse">
      {/* ── Hero Banner + 2 Side Promo Cards Skeleton ── */}
      <div className="w-full pt-4">
        <div className="container px-3 sm:px-6">
          <div className="flex flex-col lg:flex-row gap-4 items-stretch">
            {/* Main Hero Card */}
            <div className="flex-1 min-w-0 rounded-2xl sm:rounded-3xl bg-card storefront-surface p-5 sm:p-8 lg:p-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-center min-h-[340px] sm:min-h-[400px]">
              <div className="md:col-span-7 space-y-4">
                <div className="h-5 w-36 rounded-full bg-amber-500/20" />
                <div className="space-y-2">
                  <div className="h-9 sm:h-11 w-11/12 rounded-xl bg-muted/80" />
                  <div className="h-9 sm:h-11 w-3/4 rounded-xl bg-muted/70" />
                </div>
                <div className="space-y-1.5 pt-1">
                  <div className="h-3.5 w-5/6 rounded bg-muted/50" />
                  <div className="h-3.5 w-2/3 rounded bg-muted/40" />
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <div className="h-11 w-36 rounded-full bg-amber-500/30" />
                  <div className="h-11 w-32 rounded-full bg-muted/50" />
                </div>
              </div>
              <div className="hidden md:flex md:col-span-5 justify-end">
                <div className="w-full max-w-[300px] aspect-[4/3] rounded-2xl bg-muted/50" />
              </div>
            </div>

            {/* 2 Right-Side Stacked Promo Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 lg:w-[300px] xl:w-[320px] shrink-0">
              {[0, 1].map((idx) => (
                <div
                  key={idx}
                  className="rounded-2xl sm:rounded-3xl bg-card storefront-surface p-4 sm:p-5 flex flex-col justify-between min-h-[140px] sm:min-h-[188px]"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-8 w-8 rounded-xl bg-muted/60" />
                    <div className="h-5 w-16 rounded-full bg-muted/50" />
                  </div>
                  <div className="space-y-2 pt-4">
                    <div className="h-4 w-3/4 rounded bg-muted/80" />
                    <div className="h-3 w-full rounded bg-muted/50" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Center-Aligned Page Body ── */}
      <div className="container px-3 sm:px-6 pb-16 space-y-10 sm:space-y-14">
        {/* Quick Category Bar Skeleton */}
        <div className="flex gap-3 sm:gap-4 overflow-hidden">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2 shrink-0 w-20 sm:w-24">
              <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-2xl bg-card storefront-surface" />
              <div className="h-3 w-14 rounded bg-muted/50" />
            </div>
          ))}
        </div>

        {/* Product Section Skeleton (5-col desktop matching Flash Deals / Featured) */}
        <div className="space-y-5">
          <div className="flex items-end justify-between gap-3">
            <div className="space-y-2">
              <div className="h-3 w-24 rounded bg-amber-500/20" />
              <div className="h-7 w-48 rounded-xl bg-muted/80" />
              <div className="h-3.5 w-64 rounded bg-muted/50" />
            </div>
            <div className="h-9 w-28 rounded-full bg-muted/60 shrink-0" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="flex flex-col rounded-2xl bg-card storefront-surface overflow-hidden"
              >
                <div className="aspect-square w-full bg-muted/50" />
                <div className="p-3.5 space-y-2">
                  <div className="h-3 w-16 rounded bg-muted/60" />
                  <div className="h-4 w-full rounded bg-muted/70" />
                  <div className="h-3 w-20 rounded bg-muted/40" />
                  <div className="pt-2 flex justify-between items-center">
                    <div className="h-5 w-20 rounded bg-muted/80" />
                    <div className="h-8 w-8 rounded-xl bg-muted/60" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
