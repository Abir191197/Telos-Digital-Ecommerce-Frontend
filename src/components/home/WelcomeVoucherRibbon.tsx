"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Ticket } from "lucide-react";
import { ROUTES } from "@/constants";

const PROMO_CODE = "WELCOME500";

const VOUCHER_PERKS = [
  "Min. order ৳5,000",
  "Official BD invoice",
  "Applied at checkout",
];

export function WelcomeVoucherRibbon() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const markCopied = () => {
    setCopied(true);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopied(false), 2000);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      markCopied();
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = PROMO_CODE;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (ok) markCopied();
      } catch {
        // Clipboard unavailable — code remains selectable via select-all
      }
    }
  };

  return (
    <section aria-label="First-order welcome voucher" className="w-full">
      <div className="relative overflow-hidden rounded-3xl bg-[#18181b] text-white border-0 storefront-surface grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-5">
        {/* Left Zone (3 of 5 cols on xl, 2 of 3 on lg — locks to Bento & Product Grid seam) */}
        <div className="lg:col-span-2 xl:col-span-3 p-5 sm:p-7 lg:p-9 flex flex-col justify-between gap-5">
          <div className="space-y-3.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
              <Ticket className="h-3.5 w-3.5 shrink-0" />
              <span>First-Order Privilege</span>
            </span>

            <div className="flex flex-col sm:flex-row sm:items-end gap-2.5 sm:gap-6">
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

          <ul className="pt-3.5 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-zinc-400">
            {VOUCHER_PERKS.map((perk) => (
              <li key={perk} className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-amber-400/75 shrink-0"
                />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Zone: Boarding-Pass Voucher Stub (2 of 5 cols on xl, 1 of 3 on lg) */}
        <div className="relative lg:col-span-1 xl:col-span-2 p-5 sm:p-7 lg:p-8 border-t border-dashed border-zinc-700/80 lg:border-t-0 lg:border-l flex flex-col justify-center gap-3.5 bg-[#202024] bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.10),transparent_62%)]">
          {/* Mobile Horizontal Perforation Notches (Left & Right on top seam — clean cutout, zero seam border) */}
          <span
            aria-hidden="true"
            className="lg:hidden pointer-events-none absolute -top-3 -left-3 h-6 w-6 rounded-full bg-background"
          />
          <span
            aria-hidden="true"
            className="lg:hidden pointer-events-none absolute -top-3 -right-3 h-6 w-6 rounded-full bg-background"
          />

          {/* Desktop Vertical Perforation Notches (Top & Bottom on left seam — clean cutout, zero seam border) */}
          <span
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute -top-3 -left-3 h-6 w-6 rounded-full bg-background"
          />
          <span
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute -bottom-3 -left-3 h-6 w-6 rounded-full bg-background"
          />

          {/* Stub Meta Header */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-400">
              Checkout Code
            </span>
            <span
              aria-live="polite"
              className={
                copied
                  ? "inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400 transition-colors"
                  : "inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-400 transition-colors"
              }
            >
              <span
                aria-hidden="true"
                className={
                  copied
                    ? "h-1.5 w-1.5 rounded-full bg-emerald-400"
                    : "h-1.5 w-1.5 rounded-full bg-emerald-500/80"
                }
              />
              <span>{copied ? "Copied to clipboard" : "Active offer"}</span>
            </span>
          </div>

          {/* Centerpiece Code Plate (click anywhere on plate to copy) */}
          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy promo code ${PROMO_CODE}`}
            className="group w-full flex items-center justify-between gap-3 rounded-2xl bg-black/35 hover:bg-black/45 border border-white/[0.07] hover:border-amber-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 px-4 py-3 transition-colors cursor-pointer text-left"
          >
            <span className="font-mono text-lg sm:text-xl font-extrabold tracking-[0.2em] text-amber-400 select-all leading-none">
              {PROMO_CODE}
            </span>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/[0.06] group-hover:bg-amber-500/15 text-zinc-400 group-hover:text-amber-400 transition-colors shrink-0">
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400 stroke-[2.5]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </span>
          </button>

          {/* Compact Single-Row Action Bar: Primary Copy + Secondary Shop Link */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className={
                copied
                  ? "flex-1 inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/35 px-4 text-xs sm:text-sm font-bold text-emerald-300 transition-colors cursor-pointer"
                  : "flex-1 inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 px-4 text-xs sm:text-sm font-bold text-zinc-950 transition-colors cursor-pointer"
              }
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 shrink-0 stroke-[2.5]" />
                  <span>Code Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 shrink-0" />
                  <span>Copy Code</span>
                </>
              )}
            </button>

            <Link
              href={ROUTES.PRODUCTS}
              className="group shrink-0 inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.13] border border-white/[0.08] text-zinc-100 px-4 text-xs sm:text-sm font-semibold transition-colors"
            >
              <span>Shop</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-amber-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
