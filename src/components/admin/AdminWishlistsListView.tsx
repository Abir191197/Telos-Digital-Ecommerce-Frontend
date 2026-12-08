"use client";

import React from "react";
import { Heart } from "lucide-react";
import { ConfirmationModal } from "@/components/common/ConfirmationModal";
import { ProductFloatingActionPill } from "./products/ProductFloatingActionPill";
import { AdminWishlistsSkeleton } from "./AdminWishlistsSkeleton";
import { AdminPagination } from "./shared/AdminPagination";
import {
  AdminWishlistTable,
  AdminWishlistCardGrid,
  AdminWishlistsKpiGrid,
  useAdminWishlistsManager,
} from "./wishlists";
import { Search, X, List, LayoutGrid, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function AdminWishlistsListView() {
  const {
    searchQuery,
    setSearchQuery,
    currentPage,
    setCurrentPage,
    viewMode,
    setViewMode,
    selectedIds,
    setSelectedIds,
    toastMessage,
    confirmDialog,
    setConfirmDialog,
    wishlistItems,
    meta,
    isLoading,
    metrics,
    handleToggleSelect,
    handleSelectAll,
    requestDeleteItem,
    requestBulkDelete,
  } = useAdminWishlistsManager();

  if (isLoading && wishlistItems.length === 0) {
    return <AdminWishlistsSkeleton />;
  }

  return (
    <div className="w-full space-y-4">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-[10000] flex items-center gap-2.5 bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-4 py-3 rounded-2xl shadow-lg animate-in slide-in-from-bottom-5 duration-200">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <p className="text-xs font-bold">{toastMessage}</p>
        </div>
      )}

      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border/60">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Customer Wishlists
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Monitor consumer purchase intent, saved products, and high-interest catalog items.
          </p>
        </div>
      </div>

      {/* KPI Cards Strip */}
      <AdminWishlistsKpiGrid metrics={metrics} />

      {/* Search & Filter Dock */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 rounded-2xl bg-card border-none admin-surface">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search customer, email, product, or SKU..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="h-10 w-full pl-9 pr-9 text-xs rounded-xl bg-muted/40 border border-border/40 focus:outline-none focus:border-amber-500 transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="hidden md:flex items-center gap-2 w-full sm:w-auto justify-end">
          <div className="flex items-center rounded-xl bg-muted/50 p-1 border border-border/40">
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={cn(
                "p-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                viewMode === "table"
                  ? "bg-card text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
              title="Table View"
            >
              <List className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("card")}
              className={cn(
                "p-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                viewMode === "card"
                  ? "bg-card text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
              title="Grid View"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content: Table (desktop) or Card Grid (always on mobile) */}
      {viewMode === "table" ? (
        <>
          <AdminWishlistTable
            items={wishlistItems}
            selectedIds={selectedIds}
            searchQuery={searchQuery}
            onToggleSelect={handleToggleSelect}
            onSelectAll={handleSelectAll}
            onDeleteItem={requestDeleteItem}
          />
          <div className="block md:hidden">
            <AdminWishlistCardGrid
              items={wishlistItems}
              selectedIds={selectedIds}
              onToggleSelect={handleToggleSelect}
              onDeleteItem={requestDeleteItem}
            />
          </div>
        </>
      ) : (
        <AdminWishlistCardGrid
          items={wishlistItems}
          selectedIds={selectedIds}
          onToggleSelect={handleToggleSelect}
          onDeleteItem={requestDeleteItem}
        />
      )}

      {/* Pagination Strip */}
      <AdminPagination
        currentPage={currentPage}
        totalPages={meta.totalPage || 1}
        pageSize={meta.limit || 12}
        totalItems={meta.total}
        itemLabel="wishlist items"
        onPageChange={setCurrentPage}
      />

      {/* Floating Bulk Action Pill */}
      <ProductFloatingActionPill
        selectedCount={selectedIds.length}
        onCancel={() => setSelectedIds([])}
        onDelete={requestBulkDelete}
      />

      {/* Confirmation Modal */}
      <ConfirmationModal
        dialog={confirmDialog}
        onClose={() => setConfirmDialog((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}
