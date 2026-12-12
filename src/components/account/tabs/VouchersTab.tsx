"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Copy, Check, Clock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/constants";

interface Voucher {
  id: string;
  code: string;
  valueMain: string;
  valueSub: string;
  title: string;
  description: string;
  minOrder: string;
  expiry: string;
  featured?: boolean;
}

const AVAILABLE_VOUCHERS: Voucher[] = [
  {
    id: "v-1",
    code: "TELOS20",
    valueMain: "20%",
    valueSub: "OFF",
    title: "Sitewide Welcome Discount",
    description: "Valid on verified electronics, audio, and accessories across the catalog.",
    minOrder: "No minimum spend",
    expiry: "Until Dec 31, 2026",
    featured: true,
  },
  {
    id: "v-2",
    code: "FREESHIP",
    valueMain: "FREE",
    valueSub: "SHIPPING",
    title: "Nationwide Express Delivery",
    description: "Zero courier charge via Steadfast or Pathao across all 64 districts.",
    minOrder: "Orders over ৳2,000",
    expiry: "No expiry",
    featured: false,
  },
  {
    id: "v-3",
    code: "TELOS1000",
    valueMain: "৳1,000",
    valueSub: "CASHBACK",
    title: "Flagship Hardware Saver",
    description: "Flat instant deduction on laptops, MacBooks, and flagship smartphones.",
    minOrder: "Orders over ৳50,000",
    expiry: "Until Nov 30, 2026",
    featured: false,
  },
];

export function VouchersTab() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = async (code: string) => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(code);
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2500);
      }
    } catch (err) {
      console.error("Failed to copy voucher code:", err);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 animate-in fade-in-50 duration-300">
      {/* Unified Header Bar */}
      <div className="flex items-start sm:items-center justify-between gap-3 border-b border-border/50 pb-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base sm:text-lg font-bold text-foreground">
              My Vouchers &amp; Promo Offers
            </h3>
            <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-400 tabular-nums">
              {AVAILABLE_VOUCHERS.length} Active
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Click any promo code to copy and apply it at checkout.
          </p>
        </div>

        <Link
          href={ROUTES.PRODUCTS}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 px-3 sm:px-4 text-xs font-semibold transition-colors active:scale-[0.98] shrink-0 whitespace-nowrap"
        >
          <span>
            Shop<span className="hidden sm:inline"> Now</span>
          </span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Horizontal Ticket Rows */}
      <div className="space-y-3">
        {AVAILABLE_VOUCHERS.map((voucher) => {
          const isCopied = copiedCode === voucher.code;

          return (
            <article
              key={voucher.id}
              className="flex flex-col sm:flex-row sm:items-stretch rounded-2xl bg-card storefront-surface overflow-hidden"
            >
              {/* Left Compact Value Stub */}
              <div className="px-4 py-3 sm:p-4 sm:w-36 shrink-0 flex sm:flex-col items-center justify-between sm:justify-center gap-2 sm:gap-1 sm:text-center bg-[#18181b] dark:bg-[#1c1c20] text-white sm:border-r sm:border-white/10">
                <div className="flex sm:flex-col items-baseline sm:items-center gap-1.5 sm:gap-0.5">
                  <span className="text-xl sm:text-2xl font-extrabold tracking-tight leading-none tabular-nums">
                    {voucher.valueMain}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                    {voucher.valueSub}
                  </span>
                </div>

                {/* Expiry shown on mobile strip */}
                <span className="sm:hidden inline-flex items-center gap-1 text-[11px] text-zinc-400 tabular-nums">
                  <Clock className="h-3 w-3 shrink-0" />
                  <span>{voucher.expiry}</span>
                </span>
              </div>

              {/* Center Offer Details */}
              <div className="flex-1 min-w-0 p-4 sm:px-6 sm:py-4 flex flex-col justify-center gap-1">
                <h4 className="text-sm sm:text-base font-bold text-foreground tracking-tight leading-snug">
                  {voucher.title}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                  {voucher.description}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground tabular-nums">
                  <span className="font-semibold text-foreground/80">
                    {voucher.minOrder}
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1">
                    <Clock className="h-3 w-3 shrink-0" />
                    <span>{voucher.expiry}</span>
                  </span>
                </div>
              </div>

              {/* Right Clickable Code Plate */}
              <div className="px-4 pb-4 sm:p-4 sm:pr-6 flex items-center sm:justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(voucher.code)}
                  aria-label={`Copy voucher code ${voucher.code}`}
                  className={cn(
                    "group w-full sm:w-auto sm:min-w-[148px] h-10 rounded-xl border border-dashed px-3 flex items-center justify-between gap-3 transition-colors cursor-pointer select-none active:scale-[0.98]",
                    isCopied
                      ? "border-emerald-600/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                      : "border-border bg-secondary/50 hover:border-amber-500/60 hover:bg-amber-500/10 text-foreground"
                  )}
                >
                  <span className="font-mono text-xs sm:text-sm font-bold tracking-[0.14em]">
                    {isCopied ? "COPIED" : voucher.code}
                  </span>
                  {isCopied ? (
                    <Check className="h-4 w-4 shrink-0 stroke-[2.5]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 shrink-0 text-muted-foreground group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors" />
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
