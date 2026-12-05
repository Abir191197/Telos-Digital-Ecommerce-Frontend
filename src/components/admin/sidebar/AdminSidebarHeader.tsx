import React from "react";
import Link from "next/link";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Logo } from "@/components/common";
import { ROUTES } from "@/constants";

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
      <div className="hidden lg:flex h-16 items-center justify-between px-3.5 rounded-br-2xl bg-gradient-to-br from-sidebar via-sidebar to-muted/60 border-b border-r border-border/70 shadow-sm">
        <Link
          href={ROUTES.DASHBOARD}
          className="flex items-center gap-2.5 overflow-hidden group min-w-0"
        >
          <Logo size={36} showText={false} />

          {isOpen && (
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-extrabold text-[14px] tracking-tight text-zinc-900 dark:text-zinc-50 truncate">
                  Telos Admin
                </span>
              </div>
              <p className="text-[11.5px] font-semibold text-zinc-600 dark:text-zinc-400 truncate flex items-center gap-1.5 mt-1 tracking-tight">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-xs shadow-emerald-500/50" />
                Store Active
              </p>
            </div>
          )}
        </Link>

        {/* Desktop Collapse Icon Toggle */}
        <button
          type="button"
          onClick={onToggleSidebar}
          className="flex h-8 w-8 items-center justify-center rounded-xl bg-muted dark:bg-zinc-800 text-foreground shadow-xs border border-border/80 hover:bg-foreground hover:text-background transition-all duration-200 cursor-pointer"
          aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
          title={isOpen ? "Collapse sidebar" : "Expand sidebar"}
        >
          {isOpen ? (
            <ChevronLeft className="h-4 w-4 stroke-[2.4]" />
          ) : (
            <ChevronRight className="h-4 w-4 stroke-[2.4]" />
          )}
        </button>
      </div>
    </>
  );
}
