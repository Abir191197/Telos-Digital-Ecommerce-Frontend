import type { Metadata } from "next";
import { Suspense } from "react";
import { CustomerAccountHub } from "@/components/account";

export const metadata: Metadata = {
  title: "Customer Hub & Orders | Telos Cart BD",
  description:
    "Manage delivery addresses, review recent order history, and track shipments in Bangladesh.",
};

export default function AccountPage() {
  return (
    <Suspense
      fallback={
        <div className="container py-4 sm:py-10 animate-pulse">
          <div className="flex flex-col lg:flex-row items-start gap-6 sm:gap-8">
            {/* Desktop Customer Sidebar Skeleton */}
            <div className="hidden lg:block lg:w-72 shrink-0 space-y-3">
              <div className="rounded-3xl bg-card storefront-surface p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-2xl bg-muted/70 shrink-0" />
                  <div className="space-y-1.5 flex-1">
                    <div className="h-4 w-28 rounded bg-muted/80" />
                    <div className="h-3 w-36 rounded bg-muted/50" />
                  </div>
                </div>
                <div className="space-y-2 pt-3 border-t border-border/50">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="h-10 w-full rounded-xl bg-muted/40" />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Dynamic Content Pane Skeleton */}
            <div className="flex-1 w-full min-w-0 space-y-6">
              <div className="h-32 rounded-3xl bg-card storefront-surface" />
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-24 rounded-2xl bg-card storefront-surface" />
                ))}
              </div>
              <div className="h-64 rounded-3xl bg-card storefront-surface" />
            </div>
          </div>
        </div>
      }
    >
      <CustomerAccountHub />
    </Suspense>
  );
}
