"use client";

import React, { useState } from "react";
import { CheckCircle2, Package } from "lucide-react";
import { MobileStickySearchBar } from "@/components/admin/shared/MobileStickySearchBar";
import { MobileFilterSheet } from "@/components/admin/shared/MobileFilterSheet";
import { MobileFloatingFilterFab } from "@/components/admin/shared/MobileFloatingFilterFab";
import {
  InventoryDesktopTable,
  InventoryCardItem,
  InventoryFilterDock,
  ManageStockModal,
  AdminInventorySkeleton,
} from "./";
import { InventoryHeader } from "./InventoryHeader";
import { InventoryKpiGrid } from "./InventoryKpiGrid";
import { InventoryPagination } from "./InventoryPagination";
import { useAdminInventory } from "./useAdminInventory";

export function AdminInventoryView() {
  const {
    viewMode,
    setViewMode,
    searchQuery,
    setSearchQuery,
    stockFilter,
    setStockFilter,
    customThreshold,
    setCustomThreshold,
    sortBy,
    setSortBy,
    selectedIds,
    toastMessage,
    managingProduct,
    isManageModalOpen,
    setIsManageModalOpen,
    currentPage,
    setCurrentPage,
    itemsPerPage,
    isProductsLoading,
    isFetching,
    products,
    backendTotal,
    totalPages,
    totalCount,
    inStockCount,
    criticalLowCount,
    reserveLowCount,
    outOfStockCount,
    handleToggleSelect,
    handleSelectAll,
    handleOpenManageStock,
    handleRefresh,
    handleExportCSV,
    showToast,
    refetchProducts,
    refetchSummary,
  } = useAdminInventory();
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  if (isProductsLoading && products.length === 0) {
    return <AdminInventorySkeleton />;
  }

  return (
    <div className="w-full space-y-4">
      <MobileStickySearchBar
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setCurrentPage(1);
        }}
        placeholder="Search by product name or SKU..."
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-[10000] flex items-center gap-2.5 bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 px-4 py-3 rounded-2xl shadow-lg animate-in slide-in-from-bottom-5 duration-200">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <p className="text-xs font-bold">{toastMessage}</p>
        </div>
      )}

      {/* Top Header Banner */}
      <InventoryHeader
        isFetching={isFetching}
        onRefresh={handleRefresh}
        onExportCSV={handleExportCSV}
      />

      {/* Database-Wide KPI Metrics Cards */}
      <InventoryKpiGrid
        totalCount={totalCount}
        inStockCount={inStockCount}
        criticalLowCount={criticalLowCount}
        reserveLowCount={reserveLowCount}
        outOfStockCount={outOfStockCount}
      />

      {/* Filter Dock */}
      <InventoryFilterDock
        searchQuery={searchQuery}
        setSearchQuery={(val) => {
          setSearchQuery(val);
          setCurrentPage(1);
        }}
        stockFilter={stockFilter}
        setStockFilter={(val) => {
          setStockFilter(val);
          setCurrentPage(1);
        }}
        customThreshold={customThreshold}
        setCustomThreshold={(val) => {
          setCustomThreshold(val);
          setCurrentPage(1);
        }}
        sortBy={sortBy}
        setSortBy={(val) => {
          setSortBy(val);
          setCurrentPage(1);
        }}
        viewMode={viewMode}
        setViewMode={setViewMode}
        totalFilteredCount={backendTotal}
      />

      {/* Desktop Table View */}
      {viewMode === "table" ? (
        <div className="space-y-4">
          <InventoryDesktopTable
            products={products}
            selectedIds={selectedIds}
            onToggleSelect={handleToggleSelect}
            onSelectAll={handleSelectAll}
            onManageStock={handleOpenManageStock}
          />

          {/* Mobile fallback when in table mode */}
          <div className="md:hidden space-y-3">
            {products.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-card border-none admin-surface text-muted-foreground">
                <Package className="h-8 w-8 mx-auto text-muted-foreground/50 mb-2" />
                <p className="font-bold text-sm text-foreground">No stock records found</p>
              </div>
            ) : (
              products.map((p) => (
                <InventoryCardItem
                  key={p.id}
                  product={p}
                  isSelected={selectedIds.includes(p.id)}
                  onToggleSelect={handleToggleSelect}
                  onManageStock={handleOpenManageStock}
                />
              ))
            )}
          </div>
        </div>
      ) : (
        /* Card Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {products.length === 0 ? (
            <div className="col-span-full p-10 text-center rounded-2xl bg-card border-none admin-surface text-muted-foreground">
              <Package className="h-10 w-10 mx-auto text-muted-foreground/50 mb-2" />
              <p className="font-bold text-sm text-foreground">No stock records found</p>
            </div>
          ) : (
            products.map((p) => (
              <InventoryCardItem
                key={p.id}
                product={p}
                isSelected={selectedIds.includes(p.id)}
                onToggleSelect={handleToggleSelect}
                onManageStock={handleOpenManageStock}
              />
            ))
          )}
        </div>
      )}

      {/* Pagination Footer */}
      <InventoryPagination
        currentPage={currentPage}
        totalPages={totalPages}
        itemsPerPage={itemsPerPage}
        totalItems={backendTotal}
        onPageChange={(page) => setCurrentPage(page)}
      />

      {/* Mobile Floating Filter Button & Sheet */}
      <MobileFloatingFilterFab
        onClick={() => setShowMobileFilters(true)}
        isFiltered={
          stockFilter !== "all" ||
          sortBy !== "stock-asc" ||
          searchQuery.trim().length > 0
        }
      />

      <MobileFilterSheet
        open={showMobileFilters}
        onClose={() => setShowMobileFilters(false)}
        title="Filter Inventory"
        isFiltered={stockFilter !== "all" || sortBy !== "stock-asc"}
        onReset={() => {
          setStockFilter("all");
          setSortBy("stock-asc");
          setCurrentPage(1);
        }}
      >
        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Stock Level
          </p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "all", label: "All Stock" },
              { id: "under_5", label: "Under 5 Units" },
              { id: "under_10", label: "Under 10 Units" },
              { id: "out_of_stock", label: "Out of Stock" },
              { id: "custom", label: "Custom Max" },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setStockFilter(opt.id as typeof stockFilter);
                  setCurrentPage(1);
                }}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  stockFilter === opt.id
                    ? "bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-400"
                    : "bg-muted/40 border-border/50 text-foreground"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {stockFilter === "custom" && (
            <div className="pt-2">
              <label className="block text-[11px] font-bold text-muted-foreground mb-1">
                Max Stock Units
              </label>
              <input
                type="number"
                min={0}
                value={customThreshold}
                onChange={(e) => {
                  setCustomThreshold(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Enter threshold..."
                className="h-10 w-full rounded-xl bg-muted/40 border border-border/60 px-3 text-xs font-medium text-foreground focus:outline-none focus:border-amber-500"
              />
            </div>
          )}
        </div>

        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Sort By
          </p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { value: "stock-asc", label: "Stock: Low to High" },
              { value: "stock-desc", label: "Stock: High to Low" },
              { value: "price-asc", label: "Price: Low to High" },
              { value: "price-desc", label: "Price: High to Low" },
              { value: "name", label: "Product Name (A-Z)" },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  setSortBy(opt.value as typeof sortBy);
                  setCurrentPage(1);
                }}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  sortBy === opt.value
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

      {/* Manage Stock Modal */}
      <ManageStockModal
        product={managingProduct}
        isOpen={isManageModalOpen}
        onClose={() => setIsManageModalOpen(false)}
        onStockUpdated={(msg) => {
          showToast(msg);
          refetchProducts();
          refetchSummary();
        }}
      />
    </div>
  );
}
