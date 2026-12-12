"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ROUTES } from "@/constants";
import {
  RotateCcw,
  Home,
  ShoppingBag,
  AlertTriangle,
  Headphones,
  LifeBuoy,
} from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to console or error reporter
    console.error("Application Error Boundary caught:", error);
  }, [error]);

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center px-4 py-16 sm:py-24 overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="w-full max-w-xl text-center space-y-8">
        {/* Error Icon Badge */}
        <div className="relative inline-flex items-center justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-red-500/10 text-red-700 dark:text-red-400 border border-red-500/25">
            <AlertTriangle className="h-10 w-10" />
          </div>
        </div>

        {/* Heading & Information */}
        <div className="space-y-3 max-w-md mx-auto">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-red-500/10 border border-red-500/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-red-700 dark:text-red-400">
            <span>Temporary Technical Glitch</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Something went wrong while loading this page
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Our systems hit an unexpected hiccup. Your cart items and account details remain safe and untouched in your local session.
          </p>

          {/* Digest or error detail for debugging */}
          {error?.digest && (
            <p className="font-mono text-[10px] text-muted-foreground bg-muted/60 rounded-lg px-2.5 py-1 inline-block">
              Error Digest: {error.digest}
            </p>
          )}
        </div>

        {/* Priority Action Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-amber-500 hover:bg-amber-400 text-zinc-950 px-6 py-3.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Try Again / Reload</span>
          </button>

          <Link
            href={ROUTES.HOME}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-foreground text-background px-6 py-3.5 text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
          >
            <Home className="h-4 w-4" />
            <span>Return to Home</span>
          </Link>

          <Link
            href={ROUTES.PRODUCTS}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border/80 bg-card hover:bg-muted/60 text-foreground px-5 py-3.5 text-xs sm:text-sm font-bold shadow-xs active:scale-98 transition-all cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-amber-700 dark:text-amber-400" />
            <span>Go to Catalog</span>
          </Link>
        </div>

        {/* Support Hotline Strip */}
        <div className="pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Headphones className="h-4 w-4 text-amber-700 dark:text-amber-400 shrink-0" />
            <span>Still experiencing trouble? Our support team is ready.</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="tel:+8801700000000"
              className="font-bold text-foreground hover:text-amber-700 dark:hover:text-amber-400 transition-colors tabular-nums"
            >
              +880 1700-000000
            </a>
            <span className="text-border">|</span>
            <Link
              href={ROUTES.CONTACT}
              className="font-bold text-amber-700 dark:text-amber-400 hover:underline inline-flex items-center gap-1"
            >
              <LifeBuoy className="h-3.5 w-3.5" />
              <span>Help Center</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
