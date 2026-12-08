"use client";

import React from "react";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";
import { AdminMobileBottomNav } from "./AdminMobileBottomNav";
import { useSidebarStore } from "@/stores/sidebar.store";
import { cn } from "@/lib/utils";

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isOpen } = useSidebarStore();

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Sidebar navigation */}
      <AdminSidebar />

      {/* Unified Frame Area */}
      <div
        className={cn(
          "flex-1 flex flex-col min-w-0 transition-[padding] duration-300 relative",
          isOpen ? "lg:pl-64" : "lg:pl-20"
        )}
      >
        <AdminHeader />

        <main className="flex-1 p-4 sm:p-5 pb-20 sm:pb-6 w-full space-y-4">
          {children}
        </main>
      </div>

      {/* Admin Mobile Bottom Navigation */}
      <AdminMobileBottomNav />
    </div>
  );
}
