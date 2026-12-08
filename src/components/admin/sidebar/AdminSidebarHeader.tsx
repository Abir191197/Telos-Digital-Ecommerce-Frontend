import React from "react";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Logo } from "@/components/common";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/utils";

interface AdminSidebarHeaderProps {
  isOpen: boolean;
  onToggleSidebar: () => void;
  onCloseMobile: () => void;
}

export function AdminSidebarHeader({
  isOpen,
  onToggleSidebar,
  onCloseMobile,
}: AdminSidebarHeaderProps) {
  return (
    <>
      {/* On Mobile: Rich Admin Profile Card */}
      <div className="lg:hidden flex items-center justify-between p-3.5 bg-muted/40 border-b border-border/70">
        <div className="flex items-center gap-3 min-w-0">
          {/* Admin Avatar Squircle */}
          <div className="relative shrink-0 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-500 to-amber-600 font-black text-white text-xs shadow-xs">
            AD
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 border-2 border-sidebar" />
          </div>
          {/* Info */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 leading-none">
              <span className="font-bold text-xs text-foreground truncate">
                Store Administrator
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground truncate mt-0.5">
              admin@telos.com.bd
            </p>
          </div>
        </div>

        {/* Close Drawer Button */}
        <button
          type="button"
          onClick={onCloseMobile}
          className="p-1.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer transition-colors shrink-0"
          aria-label="Close sidebar"
        >
          <X className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* On Desktop: Standard Brand Header with Collapse Toggle */}
      <div
        className={cn(
          "hidden lg:flex h-16 items-center bg-sidebar border-b border-border/50",
          isOpen ? "justify-between px-3.5" : "justify-center gap-1.5 px-2"
        )}
      >
        <Link
          href={ROUTES.DASHBOARD}
          className="flex items-center gap-2.5 overflow-hidden group min-w-0"
        >
          <Logo size={isOpen ? 34 : 26} showText={false} />

          {isOpen && (
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-heading font-semibold text-[15px] tracking-tight text-sidebar-foreground truncate">
                  Telos Admin
                </span>
              </div>
              <p className="text-[11px] font-medium text-muted-foreground truncate flex items-center gap-1.5 mt-1 tracking-tight">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Store Active
              </p>
            </div>
          )}
        </Link>

        {/* Desktop Collapse Icon Toggle */}
        <button
          type="button"
          onClick={onToggleSidebar}
          className={cn(
            "flex items-center justify-center rounded-lg bg-sidebar-accent/80 text-muted-foreground hover:text-foreground hover:bg-sidebar-accent transition-colors duration-150 cursor-pointer shrink-0",
            isOpen ? "h-8 w-8" : "h-7 w-7"
          )}
          aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
          title={isOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          {isOpen ? (
            <ChevronLeft className="h-4 w-4 stroke-[1.8]" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5 stroke-[1.8]" />
          )}
        </button>
      </div>
    </>
  );
}
