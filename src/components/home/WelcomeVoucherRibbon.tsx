"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { ROUTES } from "@/constants";

const PROMO_CODE = "WELCOME500";

export function WelcomeVoucherRibbon() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section aria-label="First-order welcome voucher" className="w-full">
      <div className="relative overflow-hidden rounded-3xl bg-[#18181b] text-white storefront-surface grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-5">
        {/* Left Zone (3 of 5 cols on xl, 2 of 3 on lg — locks to Bento & Product Grid seam) */}
        <div className="lg:col-span-2 xl:col-span-3 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <span className="block text-xs font-medium text-zinc-400">
              First-order privilege
            </span>

            <div className="flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-6">
              <div className="shrink-0 flex items-baseline gap-1.5">
                <span className="text-4xl sm:text-5xl font-extrabold tracking-tight tabular-nums leading-none text-white">
                  ৳500
                </span>
                <span className="text-sm sm:text-base font-bold uppercase tracking-wider text-amber-400">
                  Off
                </span>
              </div>

              <div className="space-y-1 max-w-md">
                <h2 className="text-base sm:text-lg font-bold tracking-tight text-white leading-snug">
                  Plus free express delivery on orders over ৳5,000
                </h2>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  24h Dhaka express dispatch and insured nationwide courier on
                  all official hardware.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-400">
            <span>Minimum order ৳5,000</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span>Official Bangladesh invoice</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span>Applied directly at checkout</span>
          </div>
        </div>

        {/* Right Zone: Perforated Voucher Stub (2 of 5 cols on xl, 1 of 3 on lg) */}
        <div className="relative lg:col-span-1 xl:col-span-2 p-6 sm:p-8 lg:p-10 border-t border-dashed border-zinc-700/80 lg:border-t-0 lg:border-l flex flex-col justify-between gap-4 bg-[#202024]">
          {/* Subtle Ticket Perforation Notches on Desktop Seam */}
          <span
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute -top-3 -left-3 h-6 w-6 rounded-full bg-background"
          />
          <span
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute -bottom-3 -left-3 h-6 w-6 rounded-full bg-background"
          />

          <div className="space-y-2">
            <span className="block text-xs font-medium text-zinc-400">
              Checkout code
            </span>

            <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#141417] border border-white/10 p-2 pl-4">
              <span className="font-mono text-sm sm:text-base font-bold tracking-widest text-amber-400 select-all">
                {PROMO_CODE}
              </span>

              <button
                type="button"
                onClick={handleCopy}
                aria-label={`Copy promo code ${PROMO_CODE}`}
                className={
                  copied
                    ? "inline-flex h-9 items-center gap-1.5 rounded-xl bg-emerald-500/15 px-3.5 text-xs font-semibold text-emerald-400 transition-colors cursor-pointer shrink-0"
                    : "inline-flex h-9 items-center gap-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 px-3.5 text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
                }
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 shrink-0" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 shrink-0 text-zinc-300" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <Link
            href={ROUTES.PRODUCTS}
            className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white hover:bg-zinc-200 text-zinc-950 px-5 text-xs sm:text-sm font-bold transition-colors"
          >
            <span>Shop catalog</span>
            <ArrowUpRight className="h-4 w-4 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
