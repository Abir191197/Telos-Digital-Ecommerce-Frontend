import React from "react";
import Link from "next/link";
import { User, ChevronRight } from "lucide-react";
import { ROUTES } from "@/constants";

export function AccountUnauthenticatedState() {
  return (
    <div className="container max-w-lg mx-auto py-16 text-center space-y-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/10 text-amber-600 mx-auto">
        <User className="h-8 w-8" />
      </div>
      <h2 className="text-xl font-bold text-foreground">
        Sign In to View Your Account
      </h2>
      <p className="text-xs sm:text-sm text-muted-foreground max-w-sm mx-auto">
        Please sign in to track live Bangladesh courier shipments, review your
        purchase history, and manage addresses.
      </p>
      <div className="pt-2">
        <Link
          href={ROUTES.LOGIN}
          className="inline-flex items-center gap-2 rounded-xl bg-zinc-950 text-white hover:bg-amber-500 hover:text-zinc-950 dark:bg-amber-500 dark:text-zinc-950 dark:hover:bg-amber-400 px-6 py-3 text-xs font-semibold active:scale-[0.98] transition-colors cursor-pointer"
        >
          <span>Sign In to Your Account</span>
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Guest Quick Exploration Links */}
      <div className="pt-6 grid grid-cols-2 gap-2 text-left">
        <Link
          href={ROUTES.FLASH_DEALS}
          className="flex items-center justify-between p-3 rounded-2xl border border-border/40 bg-card hover:bg-muted/50 text-xs font-semibold text-foreground transition-colors"
        >
          <span>⚡ Flash Deals</span>
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
        </Link>
        <Link
          href={ROUTES.BRANDS}
          className="flex items-center justify-between p-3 rounded-2xl border border-border/40 bg-card hover:bg-muted/50 text-xs font-semibold text-foreground transition-colors"
        >
          <span>🏷️ All Brands</span>
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
        </Link>
        <Link
          href={ROUTES.CATEGORIES}
          className="flex items-center justify-between p-3 rounded-2xl border border-border/40 bg-card hover:bg-muted/50 text-xs font-semibold text-foreground transition-colors"
        >
          <span>📦 All Categories</span>
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
        </Link>
        <Link
          href={ROUTES.CONTACT}
          className="flex items-center justify-between p-3 rounded-2xl border border-border/40 bg-card hover:bg-muted/50 text-xs font-semibold text-foreground transition-colors"
        >
          <span>🎧 24/7 Support</span>
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
        </Link>
      </div>
    </div>
  );
}
