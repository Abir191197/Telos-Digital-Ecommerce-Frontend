import React from "react";
import Link from "next/link";
import { AppImage } from "@/components/shared";
import {
  User,
  ShieldCheck,
  Edit3,
  ChevronRight,
  LogOut,
  Flame,
  Tag,
  LayoutGrid,
  ShoppingBag,
  Headphones,
  FileQuestion,
  FileText,
  ShieldAlert,
  Info,
} from "lucide-react";
import { ROUTES } from "@/constants";
import type { CustomerUser } from "@/stores/auth.store";
import type { Order } from "@/types/order.types";
import {
  ACCOUNT_NAV_GROUPS,
  AccountTabKey,
} from "../accountNavData";

interface AccountMobileMenuProps {
  user: CustomerUser;
  orders: Order[];
  wishlistCount: number;
  pendingReviewCount: number;
  onSelectTab: (tab: AccountTabKey) => void;
  onLogout: () => void;
}

export function AccountMobileMenu({
  user,
  orders,
  wishlistCount,
  pendingReviewCount,
  onSelectTab,
  onLogout,
}: AccountMobileMenuProps) {
  return (
    <div className="space-y-4 pb-8">
      {/* Top User Profile Card */}
      <div className="rounded-2xl border border-border/70 bg-card p-4 shadow-xs">
        <div className="flex items-center gap-3.5">
          <div className="relative h-14 w-14 shrink-0 rounded-xl border border-border bg-muted/40 flex items-center justify-center overflow-hidden text-foreground">
            <AppImage
              src={user.avatar}
              alt={user.name}
              fill
              className="object-cover"
              fallbackIcon={<User className="h-6 w-6 stroke-[1.5] text-muted-foreground" />}
            />
          </div>

          <div className="min-w-0 flex-1 space-y-0.5">
            <div className="flex items-center gap-1.5">
              <h2 className="text-base font-bold text-foreground truncate">
                {user.name}
              </h2>
              <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            </div>
            <p className="text-xs text-muted-foreground truncate">
              {user.phone}
            </p>

            <div className="flex items-center justify-between pt-0.5 gap-2">
              <p className="text-xs text-muted-foreground truncate flex-1">
                {user.email}
              </p>

              <button
                type="button"
                onClick={() => onSelectTab("profile")}
                className="inline-flex items-center justify-center h-7 w-7 rounded-lg border border-border/70 bg-muted/40 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors shrink-0 cursor-pointer"
                aria-label="Edit Profile"
                title="Edit Profile"
              >
                <Edit3 className="h-3.5 w-3.5 stroke-[2]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Grouped Navigation Sections */}
      <div className="space-y-4">
        {ACCOUNT_NAV_GROUPS.map((group) => {
          const isPreferences = group.group === "Preferences & Wallet";

          return (
            <React.Fragment key={group.group}>
              {isPreferences && (
                <div className="space-y-1.5">
                  <p className="px-1 text-[11px] font-semibold tracking-wide text-muted-foreground">
                    Shop &amp; Discovery
                  </p>
                  <div className="rounded-2xl border border-border/70 bg-card divide-y divide-border/50 overflow-hidden shadow-xs">
                    <Link
                      href={ROUTES.FLASH_DEALS}
                      className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/40 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-950 text-amber-400 dark:bg-amber-500/15">
                          <Flame className="h-4 w-4 fill-amber-400" />
                        </div>
                        <div className="flex flex-col">
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-semibold text-foreground">
                              Flash Deals
                            </span>
                            <span className="rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/25 font-semibold px-1.5 py-0.2 text-[10px]">
                              Live
                            </span>
                          </div>
                          <span className="text-[11px] text-muted-foreground">
                            Limited-time discounts &amp; mega savings
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
                    </Link>

                    <Link
                      href={ROUTES.BRANDS}
                      className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/40 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <Tag className="h-4.5 w-4.5 text-muted-foreground group-hover:text-foreground stroke-[1.8]" />
                        <span className="text-sm font-medium text-foreground">
                          All Brands
                        </span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
                    </Link>

                    <Link
                      href={ROUTES.CATEGORIES}
                      className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/40 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <LayoutGrid className="h-4.5 w-4.5 text-muted-foreground group-hover:text-foreground stroke-[1.8]" />
                        <span className="text-sm font-medium text-foreground">
                          All Categories
                        </span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
                    </Link>

                    <Link
                      href={ROUTES.PRODUCTS}
                      className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/40 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <ShoppingBag className="h-4.5 w-4.5 text-muted-foreground group-hover:text-foreground stroke-[1.8]" />
                        <span className="text-sm font-medium text-foreground">
                          Catalog &amp; All Products
                        </span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              )}

              <div className="space-y-1.5">
                <p className="px-1 text-[11px] font-semibold tracking-wide text-muted-foreground">
                  {group.group}
                </p>
                <div className="rounded-2xl border border-border/70 bg-card divide-y divide-border/50 overflow-hidden shadow-xs">
                  {group.items.map((item) => {
                    const Icon = item.icon;

                    let badgeContent: React.ReactNode = null;
                    if (item.id === "orders" && orders.length > 0) {
                      badgeContent = (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-muted text-foreground tabular-nums">
                          {orders.length}
                        </span>
                      );
                    } else if (item.id === "tracking") {
                      badgeContent = (
                        <span className="text-[11px] font-medium text-muted-foreground">
                          Live Courier
                        </span>
                      );
                    } else if (item.id === "wishlist" && wishlistCount > 0) {
                      badgeContent = (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-muted text-foreground tabular-nums">
                          {wishlistCount}
                        </span>
                      );
                    } else if (item.id === "reviews" && pendingReviewCount > 0) {
                      badgeContent = (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400 tabular-nums">
                          {pendingReviewCount} new
                        </span>
                      );
                    } else if (item.id === "addresses") {
                      badgeContent = (
                        <span className="text-xs text-muted-foreground tabular-nums">
                          {user.addresses.length} saved
                        </span>
                      );
                    } else if (item.id === "vouchers") {
                      badgeContent = (
                        <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md">
                          3 Active
                        </span>
                      );
                    } else if (item.id === "payments") {
                      badgeContent = (
                        <span className="text-xs font-semibold text-muted-foreground tabular-nums">
                          ৳ 70
                        </span>
                      );
                    }

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectTab(item.id)}
                        className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/40 transition-colors cursor-pointer text-left group"
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="h-4.5 w-4.5 text-muted-foreground group-hover:text-foreground stroke-[1.8]" />
                          <span className="text-sm font-medium text-foreground">
                            {item.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {badgeContent}
                          <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </React.Fragment>
          );
        })}

        {/* Customer Care & Help */}
        <div className="space-y-1.5">
          <p className="px-1 text-[11px] font-semibold tracking-wide text-muted-foreground">
            Customer Care &amp; Help
          </p>
          <div className="rounded-2xl border border-border/70 bg-card divide-y divide-border/50 overflow-hidden shadow-xs">
            <Link
              href={ROUTES.CONTACT}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/40 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Headphones className="h-4.5 w-4.5 text-muted-foreground group-hover:text-foreground stroke-[1.8]" />
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-foreground">
                    24/7 Support Hotline &amp; Contact
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    +880 1700-000000 · Live assistance
                  </span>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <button
              type="button"
              onClick={() => onSelectTab("returns")}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/40 transition-colors text-left group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <FileQuestion className="h-4.5 w-4.5 text-muted-foreground group-hover:text-foreground stroke-[1.8]" />
                <span className="text-sm font-medium text-foreground">
                  FAQ &amp; Returns Policy
                </span>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Legal & Info */}
        <div className="space-y-1.5">
          <p className="px-1 text-[11px] font-semibold tracking-wide text-muted-foreground">
            Legal &amp; Information
          </p>
          <div className="rounded-2xl border border-border/70 bg-card divide-y divide-border/50 overflow-hidden shadow-xs">
            <Link
              href={ROUTES.TERMS}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/40 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-4.5 w-4.5 text-muted-foreground group-hover:text-foreground stroke-[1.8]" />
                <span className="text-sm font-medium text-foreground">
                  Terms &amp; Conditions
                </span>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              href={ROUTES.PRIVACY_POLICY}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/40 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <ShieldAlert className="h-4.5 w-4.5 text-muted-foreground group-hover:text-foreground stroke-[1.8]" />
                <span className="text-sm font-medium text-foreground">
                  Privacy Policy
                </span>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <Link
              href={ROUTES.ABOUT}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/40 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <Info className="h-4.5 w-4.5 text-muted-foreground group-hover:text-foreground stroke-[1.8]" />
                <span className="text-sm font-medium text-foreground">
                  About Telos Cart
                </span>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Sign Out */}
        <div className="pt-1">
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center justify-between px-4 py-3 rounded-2xl border border-rose-500/30 bg-rose-500/5 hover:bg-rose-500/10 text-rose-600 dark:text-rose-400 transition-colors cursor-pointer text-left group"
          >
            <div className="flex items-center gap-3">
              <LogOut className="h-4.5 w-4.5 stroke-[1.8]" />
              <span className="text-sm font-semibold">Sign Out</span>
            </div>
            <ChevronRight className="h-4 w-4 opacity-70 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
