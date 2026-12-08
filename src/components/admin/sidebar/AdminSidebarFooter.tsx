import React from "react";
import { LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

interface AdminSidebarFooterProps {
  isOpen: boolean;
  isMobileOpen: boolean;
  onLogout: () => void;
}

export function AdminSidebarFooter({
  isOpen,
  isMobileOpen,
  onLogout,
}: AdminSidebarFooterProps) {
  const showLabel = isOpen || isMobileOpen;

  return (
    <div className="border-t border-border/40 p-2.5 space-y-1">
      <button
        type="button"
        onClick={onLogout}
        title={!showLabel ? "Log Out" : undefined}
        className={cn(
          "flex items-center rounded-xl text-[13px] font-medium text-destructive hover:bg-destructive/10 transition-colors cursor-pointer",
          showLabel
            ? "w-full gap-3 px-3 py-1.5"
            : "h-9 w-10 mx-auto justify-center"
        )}
      >
        <LogOut className="h-4 w-4 shrink-0 stroke-[1.8]" />
        {showLabel && <span className="truncate">Log Out</span>}
      </button>
    </div>
  );
}
