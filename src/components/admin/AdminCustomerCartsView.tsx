"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  ShoppingCart,
  RotateCcw,
  Box,
} from "lucide-react";
import Link from "next/link";
import { AdminCustomerCart } from "@/types/customer-cart.types";
import { CategoryPagination } from "@/components/admin/categories/CategoryPagination";
import { MobileStickySearchBar } from "@/components/admin/shared/MobileStickySearchBar";
import { MobileFilterSheet } from "@/components/admin/shared/MobileFilterSheet";
import { MobileFloatingFilterFab } from "@/components/admin/shared/MobileFloatingFilterFab";
import {
  CartKpiStrip,
  CartFilterDock,
  CartDesktopTable,
  CartCardGrid,
  CartMobileList,
  CartInspectDrawer,
} from "./carts";

const PAGE_SIZE = 8;

export function AdminCustomerCartsView() {
  const [carts] = useState<AdminCustomerCart[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState<"date-desc" | "date-asc" | "amount-desc" | "amount-asc">("date-desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<"table" | "card">("table");
  const [inspectingCart, setInspectingCart] = useState<AdminCustomerCart | null>(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Desktop dropdown state
  const [openDropdown, setOpenDropdown] = useState<"status" | "sort" | null>(null);

  // Close thematic dropdowns on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest("[data-thematic-dropdown]")) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  // Filter & Search computation
  const filteredCarts = useMemo(() => {
    return carts
      .filter((cart) => {
        const matchesStatus =
          statusFilter === "all" || cart.status === statusFilter;

        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
          !q ||
          cart.customerName.toLowerCase().includes(q) ||
          cart.customerEmail.toLowerCase().includes(q) ||
          (cart.customerPhone && cart.customerPhone.includes(q)) ||
          cart.city.toLowerCase().includes(q) ||
          cart.items.some((i) => i.productName.toLowerCase().includes(q));

        return matchesStatus && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "amount-desc") return b.subtotal - a.subtotal;
        if (sortBy === "amount-asc") return a.subtotal - b.subtotal;
        const timeA = new Date(a.updatedAt).getTime();
        const timeB = new Date(b.updatedAt).getTime();
        return sortBy === "date-desc" ? timeB - timeA : timeA - timeB;
      });
  }, [carts, statusFilter, searchQuery, sortBy]);

  const totalPages = Math.ceil(filteredCarts.length / PAGE_SIZE) || 1;
  const paginatedCarts = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredCarts.slice(start, start + PAGE_SIZE);
  }, [filteredCarts, currentPage]);

  // KPI Metrics
  const activeCount = useMemo(() => carts.filter((c) => c.status === "active").length, [carts]);
  const abandonedList = useMemo(() => carts.filter((c) => c.status === "abandoned"), [carts]);
  const abandonedValue = useMemo(() => abandonedList.reduce((sum, c) => sum + c.subtotal, 0), [abandonedList]);
  const highValueCount = useMemo(() => carts.filter((c) => c.subtotal >= 50000).length, [carts]);

  return (
    <div className="w-full space-y-4">
      <MobileStickySearchBar
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setCurrentPage(1);
        }}
        placeholder="Search active shopper carts..."
      />

      {/* ── Desktop Top Header Banner ── */}
      <div className="hidden md:flex flex-row items-center justify-between gap-3 pb-3 border-b border-border/70">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
              Customer Active Carts &amp; Bag Audit
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Live Sessions
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Real-time tracking of buyer cart selections, abandoned bag values, and recovery nudges.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* Workspace Tabs */}
          <div className="flex rounded-xl bg-muted/50 p-1 border border-border/60 text-xs">
            <Link
              href="/dashboard/orders"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold text-muted-foreground hover:text-foreground transition-all"
            >
              <Box className="h-3.5 w-3.5" />
              <span>Orders</span>
            </Link>
            <Link
              href="/dashboard/orders?tab=carts"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold bg-background text-foreground shadow-2xs transition-all"
            >
              <ShoppingCart className="h-3.5 w-3.5 text-amber-500" />
              <span>Active Carts ({carts.length})</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </Link>
          </div>
        </div>
      </div>

      {/* ── KPI Metric Summary Strip ── */}
      <CartKpiStrip
        totalActiveCarts={activeCount}
        abandonedValue={abandonedValue}
        abandonedCount={abandonedList.length}
        highValueCount={highValueCount}
      />

      {/* ── Desktop Thematic Filter Dock ── */}
      <CartFilterDock
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
        viewMode={viewMode}
        setViewMode={setViewMode}
        openDropdown={openDropdown}
        setOpenDropdown={setOpenDropdown}
        onResetPage={() => setCurrentPage(1)}
      />

      {/* ── Main Log Streams ── */}
      <div className="space-y-4">
        {/* Mobile View: Cards */}
        <CartMobileList carts={paginatedCarts} onInspect={setInspectingCart} />

        {/* Desktop View: Table vs Cards */}
        {viewMode === "table" ? (
          <CartDesktopTable carts={paginatedCarts} onInspect={setInspectingCart} />
        ) : (
          <div className="hidden md:block">
            <CartCardGrid carts={paginatedCarts} onInspect={setInspectingCart} />
          </div>
        )}

        {/* Shared Pagination Footer */}
        {filteredCarts.length > 0 && (
          <CategoryPagination
            currentPage={currentPage}
            totalPages={totalPages}
            pageSize={PAGE_SIZE}
            totalItems={filteredCarts.length}
            itemLabel="carts"
            onPageChange={setCurrentPage}
          />
        )}
      </div>

      {/* ── Mobile Floating Filter Button & Sheet ── */}
      <MobileFloatingFilterFab
        onClick={() => setShowMobileFilters(true)}
        isFiltered={
          statusFilter !== "all" ||
          sortBy !== "date-desc" ||
          searchQuery.trim().length > 0
        }
      />

      <MobileFilterSheet
        open={showMobileFilters}
        onClose={() => setShowMobileFilters(false)}
        title="Filter Carts"
        isFiltered={statusFilter !== "all" || sortBy !== "date-desc"}
        onReset={() => {
          setStatusFilter("all");
          setSortBy("date-desc");
          setCurrentPage(1);
        }}
      >
        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Session Status
          </p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "all", label: "All" },
              { id: "active", label: "Active" },
              { id: "abandoned", label: "Abandoned" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setStatusFilter(opt.id);
                  setCurrentPage(1);
                }}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  statusFilter === opt.id
                    ? "bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-400"
                    : "bg-muted/40 border-border/50 text-foreground"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Sort By
          </p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "date-desc", label: "Newest Updated" },
              { id: "date-asc", label: "Oldest Updated" },
              { id: "amount-desc", label: "Highest Value" },
              { id: "amount-asc", label: "Lowest Value" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setSortBy(opt.id as typeof sortBy);
                  setCurrentPage(1);
                }}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  sortBy === opt.id
                    ? "bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-400"
                    : "bg-muted/40 border-border/50 text-foreground"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </MobileFilterSheet>

      {/* ── Inspect Drawer ── */}
      <CartInspectDrawer
        cart={inspectingCart}
        onClose={() => setInspectingCart(null)}
      />
    </div>
  );
}
