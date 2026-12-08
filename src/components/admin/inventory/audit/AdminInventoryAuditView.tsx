"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Download,
  ArrowLeft,
  Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { PageLoader } from "@/components/common";
import { KpiCard } from "../../dashboard/KpiCard";
import { AdminPagination } from "../../shared/AdminPagination";
import { MobileStickySearchBar } from "@/components/admin/shared/MobileStickySearchBar";
import { MobileFilterSheet } from "@/components/admin/shared/MobileFilterSheet";
import { MobileFloatingFilterFab } from "@/components/admin/shared/MobileFloatingFilterFab";
import {
  useGetAuditLogsQuery,
  useGetAuditSummaryQuery,
  StockAuditLog,
} from "@/services/api/inventory/inventoryApi";
import {
  InventoryAuditDesktopTable,
  InventoryAuditCardItem,
  InventoryAuditFilterDock,
  AdminInventoryAuditSkeleton,
} from "./";

export function AdminInventoryAuditView() {
  const [viewMode, setViewMode] = useState<"table" | "card">("table");
  const [searchQuery, setSearchQuery] = useState("");
  const [actionFilter, setActionFilter] = useState<"all" | "INCREASE" | "DECREASE">("all");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Query parameters for audit logs
  const queryParams = useMemo(() => {
    return {
      page: currentPage,
      limit: itemsPerPage,
      searchTerm: searchQuery.trim() || undefined,
      actionType: actionFilter !== "all" ? actionFilter : undefined,
    };
  }, [currentPage, itemsPerPage, searchQuery, actionFilter]);

  // Real data fetching
  const {
    data: auditResponse,
    isLoading,
    isFetching,
    refetch: refetchLogs,
  } = useGetAuditLogsQuery(queryParams);

  const {
    data: summaryData,
    refetch: refetchSummary,
  } = useGetAuditSummaryQuery();

  const logs: StockAuditLog[] = auditResponse?.data || [];
  const backendTotal = auditResponse?.meta?.total ?? logs.length;
  const totalPages = Math.max(1, Math.ceil(backendTotal / itemsPerPage));

  const handleRefresh = () => {
    refetchLogs();
    refetchSummary();
    showToast("Audit records refreshed.");
  };

  // Export CSV helper
  const handleExportCSV = () => {
    if (logs.length === 0) {
      showToast("No audit records to export.");
      return;
    }

    const headers = [
      "Timestamp",
      "Product Name",
      "SKU",
      "Action Type",
      "Quantity",
      "Previous Stock",
      "New Stock",
      "Reason",
      "Note",
      "Performed By",
    ];

    const rows = logs.map((l) => [
      `"${l.createdAt}"`,
      `"${(l.product?.name || "").replace(/"/g, '""')}"`,
      `"${l.product?.sku || ""}"`,
      l.actionType,
      l.quantity,
      l.previousStock,
      l.newStock,
      `"${(l.reason || "").replace(/"/g, '""')}"`,
      `"${(l.note || "").replace(/"/g, '""')}"`,
      `"${l.performedBy || "Super Admin"}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `teloscart-stock-audit-${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast("Stock audit log CSV downloaded.");
  };

  if (isLoading && logs.length === 0 && !auditResponse) {
    return <AdminInventoryAuditSkeleton />;
  }

  const totalLogs = summaryData?.totalLogs ?? backendTotal;
  const totalAdded = summaryData?.totalAdded ?? 0;
  const totalRemoved = summaryData?.totalRemoved ?? 0;
  const netChange = summaryData?.netChange ?? 0;

  return (
    <div className="w-full space-y-5 sm:space-y-6">
      <MobileStickySearchBar
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setCurrentPage(1);
        }}
        placeholder="Search audit by product, SKU, reason, or admin..."
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-[10000] flex items-center gap-2.5 bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-4 py-3 rounded-2xl shadow-lg animate-in slide-in-from-bottom-5 duration-200">
          <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
          <p className="text-xs font-bold">{toastMessage}</p>
        </div>
      )}

      {/* Top Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 md:pb-3 md:border-b md:border-border/60">
        <div className="hidden md:block">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Stock Inventory Audit Log
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Immutable journal recording who, why, when, and how product stock balances were modified.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
          <Link
            href="/dashboard/inventory"
            className="h-9 px-3 rounded-xl border border-border/60 bg-card hover:bg-muted text-foreground font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Return to live inventory balances"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-muted-foreground" />
            <span>Stock Overview</span>
          </Link>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={isFetching}
            className="h-9 px-3 rounded-xl border border-border/60 bg-card hover:bg-muted text-foreground font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
            title="Refresh audit history"
          >
            <RefreshCw className={cn("h-3.5 w-3.5 text-muted-foreground", isFetching && "animate-spin text-amber-500")} />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <button
            type="button"
            onClick={handleExportCSV}
            className="h-9 px-3 rounded-xl border border-border/60 bg-card hover:bg-muted text-foreground font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Export audit records to CSV"
          >
            <Download className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <KpiCard
          title="Total Audit Events"
          rawValue={totalLogs}
          change="Immutable records"
          isPositive={true}
          icon={ShieldCheck}
        />
        <KpiCard
          title="Stock Inflow (+)"
          rawValue={totalAdded}
          change="Total units added"
          isPositive={true}
          icon={TrendingUp}
        />
        <KpiCard
          title="Stock Outflow (-)"
          rawValue={totalRemoved}
          change="Total units deducted"
          isPositive={totalRemoved === 0}
          icon={TrendingDown}
        />
        <KpiCard
          title="Net Stock Shift"
          rawValue={Math.abs(netChange)}
          prefix={netChange >= 0 ? "+" : "-"}
          change={netChange >= 0 ? "Positive growth" : "Net inventory dip"}
          isPositive={netChange >= 0}
          icon={Activity}
        />
      </div>

      {/* Filter Dock */}
      <InventoryAuditFilterDock
        searchQuery={searchQuery}
        setSearchQuery={(val) => {
          setSearchQuery(val);
          setCurrentPage(1);
        }}
        actionFilter={actionFilter}
        setActionFilter={(val) => {
          setActionFilter(val);
          setCurrentPage(1);
        }}
        viewMode={viewMode}
        setViewMode={setViewMode}
        totalFilteredCount={backendTotal}
      />

      {/* Desktop Table (NO ACTION BUTTONS per user specification) */}
      {viewMode === "table" ? (
        <div className="space-y-4">
          <InventoryAuditDesktopTable logs={logs} />

          {/* Mobile fallback when in table view on small screens */}
          <div className="md:hidden space-y-2.5">
            {logs.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-card border-none admin-surface text-muted-foreground">
                <ShieldCheck className="h-8 w-8 mx-auto text-muted-foreground/50 mb-2" />
                <p className="font-bold text-sm text-foreground">No audit entries found</p>
              </div>
            ) : (
              logs.map((log) => (
                <InventoryAuditCardItem key={log.id} log={log} />
              ))
            )}
          </div>
        </div>
      ) : (
        /* Card Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {logs.length === 0 ? (
            <div className="col-span-full p-10 text-center rounded-2xl bg-card border-none admin-surface text-muted-foreground">
              <ShieldCheck className="h-10 w-10 mx-auto text-muted-foreground/50 mb-2" />
              <p className="font-bold text-sm text-foreground">No audit entries found</p>
            </div>
          ) : (
            logs.map((log) => (
              <InventoryAuditCardItem key={log.id} log={log} />
            ))
          )}
        </div>
      )}

      {/* Mobile Floating Filter Button & Sheet */}
      <MobileFloatingFilterFab
        onClick={() => setShowMobileFilters(true)}
        isFiltered={actionFilter !== "all" || searchQuery.trim().length > 0}
      />

      <MobileFilterSheet
        open={showMobileFilters}
        onClose={() => setShowMobileFilters(false)}
        title="Filter Audit Events"
        isFiltered={actionFilter !== "all"}
        onReset={() => {
          setActionFilter("all");
          setCurrentPage(1);
        }}
      >
        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Adjustment Type
          </p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: "all", label: "All Events" },
              { id: "INCREASE", label: "Inflow (+)" },
              { id: "DECREASE", label: "Outflow (-)" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setActionFilter(opt.id as "all" | "INCREASE" | "DECREASE");
                  setCurrentPage(1);
                }}
                className={cn(
                  "px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                  actionFilter === opt.id
                    ? "bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-400"
                    : "bg-muted/40 border-border/50 text-foreground"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </MobileFilterSheet>

      {/* Pagination Footer */}
      <AdminPagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={itemsPerPage}
        totalItems={backendTotal}
        itemLabel="audit logs"
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
