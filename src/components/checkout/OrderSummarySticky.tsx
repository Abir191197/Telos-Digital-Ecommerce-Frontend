"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ProductImageDisplay } from "@/components/shared";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/utils";
import type { CartItem, CouponDiscount } from "@/types/cart.types";
import {
  Tag,
  Percent,
  Lock,
  AlertTriangle,
  ShoppingBag,
  ShieldCheck,
  Pencil,
  Check,
} from "lucide-react";
import { Button } from "@/components/common";

interface OrderSummaryStickyProps {
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  deliveryZone: "inside-dhaka" | "outside-dhaka";
  appliedCoupon: CouponDiscount | null;
  couponError: string | null;
  onApplyCoupon: (code: string) => boolean;
  onRemoveCoupon: () => void;
  total: number;
  isSubmitting?: boolean;
  isAddressValid?: boolean;
  onPromptFixAddress?: () => void;
}

export function OrderSummarySticky({
  items,
  subtotal,
  shippingFee,
  deliveryZone,
  appliedCoupon,
  couponError,
  onApplyCoupon,
  onRemoveCoupon,
  total,
  isSubmitting = false,
  isAddressValid = true,
  onPromptFixAddress,
}: OrderSummaryStickyProps) {
  const [couponInput, setCouponInput] = useState("");
  const [couponSuccessMessage, setCouponSuccessMessage] = useState<string | null>(null);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [termsError, setTermsError] = useState(false);

  const totalUnits = items.reduce((acc, item) => acc + item.quantity, 0);
  const zoneLabel = deliveryZone === "inside-dhaka" ? "Inside Dhaka" : "Outside Dhaka";

  const handleCouponSubmit = (e?: React.FormEvent | React.MouseEvent) => {
    if (e) e.preventDefault();
    if (!couponInput.trim()) return;
    const code = couponInput.trim().toUpperCase();
    const ok = onApplyCoupon(code);
    if (ok) {
      setCouponSuccessMessage(`Coupon ${code} applied!`);
      setCouponInput("");
      setTimeout(() => setCouponSuccessMessage(null), 3000);
    }
  };

  const discountAmount = appliedCoupon
    ? appliedCoupon.percentage
      ? Math.round((subtotal * appliedCoupon.percentage) / 100)
      : appliedCoupon.fixedAmount || 0
    : 0;

  return (
    <div className="rounded-3xl bg-card storefront-surface overflow-hidden">
      {/* ── Header ── */}
      <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-4 border-b border-border/50">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-400">
            <ShoppingBag className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h3 className="text-base font-bold text-foreground tracking-tight leading-tight">
              Order Summary
            </h3>
            <p className="text-[11px] text-muted-foreground font-medium tabular-nums">
              {totalUnits} {totalUnits === 1 ? "item" : "items"} in your bag
            </p>
          </div>
        </div>

        <Link
          href={ROUTES.CART}
          className="inline-flex items-center gap-1 rounded-full bg-amber-500/12 hover:bg-amber-500/20 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-400 transition-colors shrink-0"
        >
          <Pencil className="h-3 w-3" />
          <span>Edit Bag</span>
        </Link>
      </div>

      {/* ── Line Items ── */}
      <div className="max-h-64 overflow-y-auto px-5 py-3 divide-y divide-border/40">
          {items.map((item) => (
            <div
              key={item.id}
              className="py-2.5 first:pt-0.5 last:pb-0.5 flex items-center gap-3"
            >
              <div className="relative h-12 w-12 shrink-0 rounded-xl overflow-hidden bg-muted/40">
                <ProductImageDisplay
                  src={item.product.thumbnail}
                  alt={item.product.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                  fallbackIconSize={16}
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-foreground line-clamp-1">
                  {item.product.name}
                </p>
                <p className="text-[11px] text-muted-foreground truncate mt-0.5">
                  {item.product.brand || "Official Store"}
                  {item.variant ? ` · ${item.variant.name}` : ""}
                  <span className="tabular-nums"> · Qty {item.quantity}</span>
                </p>
              </div>

              <span className="text-xs font-semibold tabular-nums text-foreground whitespace-nowrap">
                ৳{item.subtotal.toLocaleString()}
              </span>
            </div>
          ))}
      </div>

      {/* ── Promo Code Zone ── */}
      <div className="px-5 py-3.5 border-t border-border/50 bg-muted/20">
        {appliedCoupon ? (
          <div className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-emerald-500/12 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <Percent className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <span className="font-bold text-emerald-700 dark:text-emerald-400 block truncate">
                  {appliedCoupon.code}
                </span>
                <span className="text-[11px] text-muted-foreground block truncate">
                  {appliedCoupon.description}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onRemoveCoupon}
              className="text-[11px] font-semibold text-red-700 dark:text-red-400 hover:underline cursor-pointer shrink-0"
            >
              Remove
            </button>
          </div>
        ) : (
          <div className="space-y-1.5">
            <label
              htmlFor="checkout-promo-input"
              className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wider"
            >
              Promo Code
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
                <input
                  id="checkout-promo-input"
                  type="text"
                  placeholder="Enter promo code"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleCouponSubmit();
                    }
                  }}
                  className="h-9 w-full pl-8 pr-3 rounded-xl border border-border/70 bg-background text-xs uppercase placeholder:normal-case placeholder:text-muted-foreground font-mono tracking-wider focus:outline-none focus:ring-1 focus:ring-amber-500/40 focus:border-amber-500"
                />
              </div>
              <Button
                type="button"
                onClick={handleCouponSubmit}
                disabled={!couponInput.trim()}
                variant="default"
                size="sm"
                className="h-9 px-3.5 font-semibold rounded-xl cursor-pointer shadow-none"
              >
                Apply
              </Button>
            </div>
          </div>
        )}

        {couponSuccessMessage && (
          <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 mt-1.5">
            {couponSuccessMessage}
          </p>
        )}
        {couponError && (
          <p className="text-[11px] font-medium text-red-700 dark:text-red-400 mt-1.5">
            {couponError}
          </p>
        )}
      </div>

      {/* ── Price Breakdown, Total & Primary CTA ── */}
      <div className="px-5 pt-4 pb-5 border-t border-border/50 space-y-4">
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="tabular-nums">Subtotal ({totalUnits} {totalUnits === 1 ? "item" : "items"})</span>
            <span className="font-semibold tabular-nums text-foreground">
              ৳{subtotal.toLocaleString()}
            </span>
          </div>

          {discountAmount > 0 && (
            <div className="flex items-center justify-between text-emerald-700 dark:text-emerald-400 font-medium">
              <span>Discount{appliedCoupon ? ` (${appliedCoupon.code})` : ""}</span>
              <span className="font-semibold tabular-nums">
                -৳{discountAmount.toLocaleString()}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span>Delivery</span>
              <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">
                {zoneLabel}
              </span>
            </span>
            {shippingFee === 0 ? (
              <span className="rounded-md bg-emerald-500/12 px-1.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                FREE
              </span>
            ) : (
              <span className="font-semibold tabular-nums text-foreground">
                ৳{shippingFee.toLocaleString()}
              </span>
            )}
          </div>
        </div>

        {/* Total Row */}
        <div className="border-t border-border/60 pt-3.5 flex items-baseline justify-between gap-2">
          <div>
            <span className="text-sm font-bold text-foreground block">
              Total Payable
            </span>
            <span className="text-[11px] text-muted-foreground">
              Incl. VAT &amp; handling
            </span>
          </div>
          <span className="text-2xl font-extrabold tabular-nums text-foreground tracking-tight">
            ৳{total.toLocaleString()}
          </span>
        </div>

        {/* Terms & Conditions Consent */}
        <div className="space-y-1.5">
          <label
            htmlFor="checkout-terms"
            className="flex items-start gap-2.5 text-[11px] text-muted-foreground leading-relaxed cursor-pointer select-none"
          >
            <input
              id="checkout-terms"
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => {
                setAcceptedTerms(e.target.checked);
                if (e.target.checked) setTermsError(false);
              }}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className={cn(
                "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-amber-500/40",
                acceptedTerms
                  ? "bg-amber-500 border-amber-500 text-zinc-950"
                  : termsError
                  ? "border-red-500 bg-red-500/10"
                  : "border-border bg-background hover:border-amber-500/60"
              )}
            >
              {acceptedTerms && <Check className="h-3 w-3 stroke-[3]" />}
            </span>
            <span>
              I agree to the{" "}
              <Link
                href={ROUTES.TERMS}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-amber-700 dark:text-amber-400 hover:underline"
              >
                Terms &amp; Conditions
              </Link>{" "}
              and{" "}
              <Link
                href={ROUTES.PRIVACY_POLICY}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-amber-700 dark:text-amber-400 hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {termsError && (
            <p className="text-[11px] font-medium text-red-700 dark:text-red-400 pl-6.5">
              Please accept the Terms &amp; Conditions to place your order.
            </p>
          )}
        </div>

        {/* Primary Confirm CTA */}
        {!isAddressValid ? (
          <button
            type="button"
            onClick={onPromptFixAddress}
            className="w-full h-11 font-bold text-xs sm:text-sm rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-400 hover:bg-amber-500/25 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
            <span>Add Phone Number to Continue</span>
          </button>
        ) : (
          <Button
            type="submit"
            form="checkout-form"
            variant="amber"
            disabled={isSubmitting}
            onClick={(e) => {
              if (!acceptedTerms) {
                e.preventDefault();
                setTermsError(true);
              }
            }}
            className="w-full h-11 font-bold text-sm rounded-xl shadow-xs active:scale-[0.99] transition-transform cursor-pointer"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center gap-2">
                <span className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
                <span>Placing Order...</span>
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Lock className="h-4 w-4 shrink-0" />
                <span>Confirm Order</span>
              </span>
            )}
          </Button>
        )}

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" />
          <span>256-bit SSL encrypted · Genuine BD warranty</span>
        </div>
      </div>
    </div>
  );
}
