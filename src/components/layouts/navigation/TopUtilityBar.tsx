"use client";

import { ROUTES } from "@/constants";
import { Check, Copy, Info, Phone, Truck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const VOUCHER_CODE = "WELCOME500";

export function TopUtilityBar() {
  const [copied, setCopied] = useState(false);

  const handleCopyVoucher = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(VOUCHER_CODE);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="border-b border-white/[0.06] bg-[#111113] text-xs text-zinc-300 transition-colors">
      <div className="container flex h-9 items-center justify-between gap-4">
        {/* Left: BD Support Hotline */}
        <div className="flex items-center gap-2 shrink-0">
          <Phone className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
          <span className="hidden xs:inline text-zinc-400">
            Support:
          </span>
          <a
            href="tel:+8801700000000"
            className="font-medium text-zinc-100 hover:text-amber-400 transition-colors tabular-nums"
          >
            +880 1700-000000
          </a>
        </div>

        {/* Center: Clean Editorial Offer Line (Zero Background Pills) */}
        <div className="hidden md:flex items-center gap-1.5 truncate text-zinc-300">
          <span>Free express delivery over ৳5,000</span>
          <span aria-hidden="true" className="text-zinc-600">
            ·
          </span>
          <span>Code</span>
          <button
            type="button"
            onClick={handleCopyVoucher}
            aria-label={`Copy promo code ${VOUCHER_CODE}`}
            className="inline-flex items-center gap-1 font-mono font-semibold text-white underline decoration-zinc-500 underline-offset-4 hover:text-amber-400 hover:decoration-amber-400 transition-colors cursor-pointer select-none"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-400 stroke-[2.5]" />
                <span className="font-sans text-emerald-400 no-underline">
                  Copied
                </span>
              </>
            ) : (
              <>
                <span>{VOUCHER_CODE}</span>
                <Copy className="h-3 w-3 text-zinc-400" />
              </>
            )}
          </button>
          <span>for ৳500 off</span>
        </div>

        {/* Right: Quick Links */}
        <div className="flex items-center gap-4 font-medium text-zinc-300 shrink-0">
          <Link
            href={ROUTES.TRACKING}
            className="flex items-center gap-1.5 hover:text-amber-400 transition-colors"
          >
            <Truck className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
            <span className="hidden sm:inline">Track Order</span>
          </Link>
          <span aria-hidden="true" className="h-3 w-px bg-zinc-800" />
          <Link
            href={ROUTES.ABOUT}
            className="flex items-center gap-1.5 hover:text-amber-400 transition-colors"
          >
            <Info className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
            <span className="hidden sm:inline">About Us</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
