"use client";

import React from "react";
import { MapPin, Package, Check } from "lucide-react";
import { AppImage } from "@/components/shared";
import type { CustomerUser } from "@/stores";
import type { AccountTabKey } from "../accountNavData";

interface OverviewQuickCardsGridProps {
  user: CustomerUser;
  onSelectTab: (tab: AccountTabKey) => void;
}

export function OverviewQuickCardsGrid({ user, onSelectTab }: OverviewQuickCardsGridProps) {
  const primaryAddress = user.addresses[0];

  return (
    <div className="order-3 lg:order-2 grid grid-cols-1 md:grid-cols-2 gap-5">
      {/* 1. Address Book Snapshot */}
      <div className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6 flex flex-col justify-between shadow-xs hover:border-border transition-colors">
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-border/50 pb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-muted text-foreground">
                <MapPin className="h-4 w-4" />
              </div>
              <span className="text-xs font-semibold tracking-wide text-muted-foreground">
                Primary Delivery Address
              </span>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab("addresses")}
              className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
            >
              Manage
            </button>
          </div>

          <div className="space-y-1.5">
            {primaryAddress ? (
              <>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-semibold text-foreground">
                    {primaryAddress.name}
                  </h4>
                  <span className="text-[10px] font-semibold text-muted-foreground bg-muted px-2 py-0.5 rounded-md">
                    {primaryAddress.label}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {primaryAddress.street}, {primaryAddress.area},{" "}
                  {primaryAddress.city} - {primaryAddress.postalCode}
                </p>
                <p className="text-xs text-foreground font-mono">
                  Phone: {primaryAddress.phone}
                </p>
              </>
            ) : (
              <p className="text-xs text-muted-foreground">
                No default delivery address configured yet.
              </p>
            )}
          </div>
        </div>

        <div className="pt-4 mt-4 border-t border-border/50 flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Courier Availability</span>
          <span className="text-xs font-semibold text-foreground">
            Steadfast &amp; Pathao
          </span>
        </div>
      </div>

      {/* 2. Saved Payment Methods Snapshot */}
      <div className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6 flex flex-col justify-between shadow-xs hover:border-border transition-colors">
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b border-border/60 pb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-muted text-foreground">
                <Package className="h-4 w-4" />
              </div>
              <span className="text-xs font-semibold tracking-wide text-muted-foreground">
                Default Payment Method
              </span>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab("payments")}
              className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline cursor-pointer"
            >
              Manage
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between p-3 rounded-xl bg-muted/40 border border-border/60">
              <div className="flex items-center gap-3">
                <div className="relative h-9 w-14 rounded-lg bg-white dark:bg-white/95 p-1 flex items-center justify-center border border-border/40 shrink-0 overflow-hidden">
                  <AppImage
                    src="/images/payment-partners/bkash.png"
                    alt="bKash"
                    fill
                    className="object-contain p-1"
                    fallbackIconSize={16}
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">bKash Personal</p>
                  <p className="text-[11px] font-mono text-muted-foreground">
                    017***-**678
                  </p>
                </div>
              </div>
              <div className="h-6 w-6 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 mt-4 border-t border-border/50 flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Default Checkout</span>
          <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
            1-Tap Ready
          </span>
        </div>
      </div>
    </div>
  );
}
