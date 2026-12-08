import React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { NavGroupItem } from "./adminNavConfig";

interface AdminSidebarNavItemProps {
  item: NavGroupItem;
  isOpen: boolean;
  isMobileOpen: boolean;
  isItemActive: boolean;
  isItemOpen: boolean;
  onToggleExpand: (title: string) => void;
  onCloseMobile: () => void;
  isSubRouteActive: (href: string) => boolean;
}

export function AdminSidebarNavItem({
  item,
  isOpen,
  isMobileOpen,
  isItemActive,
  isItemOpen,
  onToggleExpand,
  onCloseMobile,
  isSubRouteActive,
}: AdminSidebarNavItemProps) {
  const hasChildren = Boolean(item.children?.length);

  // Collapsed sidebar icon item
  if (!isOpen && !isMobileOpen) {
    return (
      <Link
        href={item.href || (item.children ? item.children[0].href : "#")}
        onClick={onCloseMobile}
        className={cn(
          "relative flex h-9 w-10 mx-auto items-center justify-center rounded-xl transition-colors duration-150",
          isItemActive
            ? "bg-card shadow-xs dark:bg-white/[0.08] dark:shadow-none text-foreground"
            : "text-muted-foreground hover:bg-sidebar-accent/70 hover:text-foreground"
        )}
        title={item.badge ? `${item.title} (${item.badge})` : item.title}
      >
        {isItemActive && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-[3px] rounded-r-full bg-amber-500" />
        )}
        <item.icon className="h-4 w-4 shrink-0 stroke-[1.8]" />
        {item.badge && (
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-amber-500" />
        )}
      </Link>
    );
  }

  // Expanded Item without children
  if (!hasChildren) {
    return (
      <Link
        href={item.href || "#"}
        onClick={onCloseMobile}
        className={cn(
          "relative group flex items-center gap-3 rounded-xl px-3 py-1.5 text-[13px] tracking-tight transition-colors duration-150",
          isItemActive
            ? "bg-card shadow-xs dark:bg-white/[0.07] dark:shadow-none text-foreground font-semibold"
            : "font-medium text-sidebar-foreground/80 hover:bg-sidebar-accent/70 hover:text-foreground"
        )}
      >
        {isItemActive && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-[3px] rounded-r-full bg-amber-500" />
        )}
        <item.icon
          className={cn(
            "h-4 w-4 shrink-0 stroke-[1.8] transition-colors",
            isItemActive
              ? "text-foreground"
              : "text-muted-foreground group-hover:text-foreground"
          )}
        />
        <span className="truncate flex-1">{item.title}</span>
        {item.badge && (
          <span
            className={cn(
              "font-mono tabular-nums text-[11px] font-medium shrink-0",
              isItemActive
                ? "text-amber-600 dark:text-amber-400"
                : "text-muted-foreground"
            )}
          >
            {item.badge}
          </span>
        )}
      </Link>
    );
  }

  // Collapsible parent with sub-items
  return (
    <div className="space-y-0.5">
      <button
        type="button"
        onClick={() => onToggleExpand(item.title)}
        className={cn(
          "w-full group flex items-center gap-3 rounded-xl px-3 py-1.5 text-[13px] tracking-tight transition-colors duration-150 cursor-pointer text-left",
          isItemActive
            ? "text-foreground font-semibold bg-sidebar-accent/60"
            : "font-medium text-sidebar-foreground/80 hover:bg-sidebar-accent/70 hover:text-foreground"
        )}
      >
        <item.icon
          className={cn(
            "h-4 w-4 shrink-0 stroke-[1.8] transition-colors",
            isItemActive
              ? "text-foreground"
              : "text-muted-foreground group-hover:text-foreground"
          )}
        />
        <span className="truncate flex-1">{item.title}</span>
        {item.badge && (
          <span className="font-mono tabular-nums text-[11px] font-medium text-muted-foreground mr-1 shrink-0">
            {item.badge}
          </span>
        )}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 stroke-[1.8] transition-transform duration-200 text-muted-foreground group-hover:text-foreground",
            isItemOpen && "rotate-180"
          )}
        />
      </button>

      {/* Sub-menu drawer */}
      {isItemOpen && (
        <div className="pl-5 pr-0.5 py-0.5 space-y-0.5">
          {item.children!.map((sub) => {
            const isSubActive = isSubRouteActive(sub.href);
            return (
              <Link
                key={sub.title}
                href={sub.href}
                onClick={onCloseMobile}
                className={cn(
                  "relative flex items-center justify-between gap-2 rounded-lg pl-4 pr-2.5 py-1.5 text-[12.5px] tracking-tight transition-colors",
                  isSubActive
                    ? "bg-card shadow-xs dark:bg-white/[0.07] dark:shadow-none text-foreground font-semibold"
                    : "font-medium text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/70"
                )}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full shrink-0 transition-colors",
                      isSubActive ? "bg-amber-500" : "bg-transparent"
                    )}
                  />
                  <span className="truncate">{sub.title}</span>
                </span>
                {sub.badge && (
                  <span
                    className={cn(
                      "font-mono tabular-nums text-[11px] font-medium shrink-0",
                      isSubActive
                        ? "text-amber-600 dark:text-amber-400"
                        : "text-muted-foreground"
                    )}
                  >
                    {sub.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
