"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { AppImage } from "@/components/shared";
import {
  ACCOUNT_NAV_GROUPS,
  type AccountTabKey,
} from "./accountNavData";
import {
  LogOut,
  ChevronRight,
  User,
} from "lucide-react";
import type { CustomerUser } from "@/stores";

interface CustomerSidebarProps {
  user: CustomerUser;
  activeTab: AccountTabKey;
  onSelectTab: (tab: AccountTabKey) => void;
  orderCount: number;
  wishlistCount: number;
  pendingReviewCount: number;
  onLogout: () => void;
}

export function CustomerSidebar({
  user,
  activeTab,
  onSelectTab,
  orderCount,
  wishlistCount,
  pendingReviewCount,
  onLogout,
}: CustomerSidebarProps) {
  return (
    <aside className="w-full space-y-3">
      {/* Compact User Identity Card */}
      <div className="rounded-2xl border border-border/70 bg-card p-3.5 shadow-xs flex items-center gap-3">
        <div className="relative h-10 w-10 shrink-0 rounded-xl border border-border bg-muted/40 overflow-hidden flex items-center justify-center">
          <AppImage
            src={user.avatar}
            alt={user.name}
            fill
            className="object-cover"
            fallbackIcon={<User className="h-4.5 w-4.5 text-muted-foreground" />}
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground truncate leading-tight">
            {user.name}
          </p>
          <p className="text-[11px] text-muted-foreground truncate mt-0.5">
            {user.email || user.phone}
          </p>
        </div>
      </div>

      {/* Navigation Group List */}
      <div className="rounded-2xl border border-border/70 bg-card p-2.5 shadow-xs divide-y divide-border/50">
        {ACCOUNT_NAV_GROUPS.map((group, groupIdx) => (
          <div
            key={group.group}
            className={cn("space-y-0.5", groupIdx > 0 && "pt-2.5 mt-2.5")}
          >
            <p className="px-3 pb-1 text-[11px] font-semibold tracking-wide text-muted-foreground">
              {group.group}
            </p>
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              let badgeCount: string | number | undefined = undefined;
              if (item.id === "orders") badgeCount = orderCount;
              if (item.id === "wishlist" && wishlistCount > 0)
                badgeCount = wishlistCount;
              if (item.id === "reviews" && pendingReviewCount > 0)
                badgeCount = `${pendingReviewCount} new`;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={cn(
                    "group flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer",
                    isActive
                      ? "bg-zinc-950 text-white dark:bg-zinc-800/90 dark:text-white border border-zinc-800/80 dark:border-amber-500/30 font-semibold"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground border border-transparent"
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0 transition-colors",
                        isActive
                          ? "text-amber-400"
                          : "text-muted-foreground group-hover:text-foreground"
                      )}
                    />
                    <span>{item.label}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {badgeCount !== undefined && (
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums",
                          isActive
                            ? "bg-white/15 text-white"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {badgeCount}
                      </span>
                    )}
                    <ChevronRight
                      className={cn(
                        "h-3.5 w-3.5 transition-all",
                        isActive
                          ? "text-amber-400"
                          : "text-muted-foreground/50 opacity-0 group-hover:opacity-100"
                      )}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        ))}

        {/* Logout button */}
        <div className="pt-2.5 mt-2.5">
          <button
            type="button"
            onClick={onLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4 shrink-0" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
