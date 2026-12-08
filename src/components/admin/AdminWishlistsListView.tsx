"use client";

import React from "react";
import { Heart } from "lucide-react";
import { ConfirmationModal } from "@/components/common/ConfirmationModal";
import { ProductFloatingActionPill } from "./products/ProductFloatingActionPill";
import { AdminWishlistsSkeleton } from "./AdminWishlistsSkeleton";
import { AdminPagination } from "./shared/AdminPagination";
import { MobileStickySearchBar } from "./shared/MobileStickySearchBar";
import {
  AdminWishlistTable,
  AdminWishlistCardGrid,
  AdminWishlistsKpiGrid,
  useAdminWishlistsManager,
} from "./wishlists";
import { Search, X, List, LayoutGrid, CheckCircle2, RotateCcw } from "lucide-react";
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
      <MobileStickySearchBar
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setCurrentPage(1);
        }}
        placeholder="Search customer, email, product, or SKU..."
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-[10000] flex items-center gap-2.5 bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-4 py-3 rounded-2xl shadow-lg animate-in slide-in-from-bottom-5 duration-200">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <p className="text-xs font-bold">{toastMessage}</p>
        </div>
      )}

      {/* Header Banner */}
      <div className="hidden md:flex md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-border/60">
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
      <div className="hidden md:flex sticky top-16 z-20 flex-row items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-card/90 backdrop-blur-xl border-none admin-surface transition-all">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search customer, email, product, or SKU..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="h-10 w-full pl-10 pr-9 rounded-xl bg-muted/40 text-xs sm:text-sm font-medium text-foreground placeholder:text-muted-foreground/60 focus:bg-background focus:ring-1.5 focus:ring-amber-500/40 focus:outline-none transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setCurrentPage(1);
              }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 justify-end">
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setCurrentPage(1);
              }}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-muted/40 text-muted-foreground hover:text-foreground text-xs font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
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
