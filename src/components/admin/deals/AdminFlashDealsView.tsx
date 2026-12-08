"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Flame,
  Zap,
  Layers,
  Search,
  AlertTriangle,
  CheckCircle2,
  X,
  ExternalLink,
  LayoutGrid,
  List,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/constants";
import { PageLoader } from "@/components/common";
import { FlashDealDesktopTable } from "./FlashDealDesktopTable";
import { FlashDealCardGrid } from "./FlashDealCardGrid";
import { FlashDealMobileList } from "./FlashDealMobileList";
import { AdminPagination } from "@/components/admin/shared/AdminPagination";
import { AdminFlashDealsSkeleton } from "./AdminFlashDealsSkeleton";
import { MobileStickySearchBar } from "@/components/admin/shared/MobileStickySearchBar";
import { MobileFilterSheet } from "@/components/admin/shared/MobileFilterSheet";
import { MobileFloatingFilterFab } from "@/components/admin/shared/MobileFloatingFilterFab";
import { useAdminFlashDeals, MAX_HOMEPAGE_FEATURED } from "./useAdminFlashDeals";

interface DealsKpiGridProps {
  totalCount: number;
  flashCount: number;
  homepageFeaturedCount: number;
}

function DealsKpiGrid({
  totalCount,
  flashCount,
  homepageFeaturedCount,
}: DealsKpiGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
      {/* Total in Flash Deals */}
      <div className="rounded-2xl border-none bg-card p-4 admin-card">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground">
            Total Flash Deals
          </span>
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-amber-600 dark:text-amber-400">
            <Zap className="h-3.5 w-3.5" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-foreground tabular-nums">
            {flashCount}
          </span>
          <span className="text-xs text-muted-foreground">active promotions</span>
        </div>
        <p className="mt-1.5 text-[11px] text-muted-foreground">
          All active deals appear on <code className="text-[10px] bg-muted px-1.5 py-0.5 rounded">/flash-deals</code>
        </p>
      </div>

      {/* Featured on Homepage (12 Limit) */}
      <div className="rounded-2xl border-none bg-card p-4 admin-card">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
            Featured on Homepage
          </span>
          <span className="rounded-full bg-primary/10 text-amber-600 dark:text-amber-400 px-2 py-0.5 text-[10px] font-semibold tabular-nums">
            {homepageFeaturedCount} / {MAX_HOMEPAGE_FEATURED} Max
          </span>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-foreground tabular-nums">
            {homepageFeaturedCount}
          </span>
          <span className="text-xs text-muted-foreground">
            / {MAX_HOMEPAGE_FEATURED} items allowed
          </span>
        </div>
        <div className="mt-2">
          <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-amber-500 transition-[width] duration-300"
              style={{ width: `${(homepageFeaturedCount / MAX_HOMEPAGE_FEATURED) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Total Catalog Items */}
      <div className="rounded-2xl border-none bg-card p-4 admin-card">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground">
            Catalog Items
          </span>
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <Layers className="h-3.5 w-3.5" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold text-foreground tabular-nums">
            {totalCount}
          </span>
          <span className="text-xs text-muted-foreground">eligible products</span>
        </div>
        <p className="mt-1.5 text-[11px] text-muted-foreground">
          Toggle switch in table to promote any item
        </p>
      </div>
    </div>
  );
}

export function AdminFlashDealsView() {
  const {
    searchQuery,
    setSearchQuery,
    filterMode,
    setFilterMode,
    selectedIds,
    updatingId,
    limitAlert,
    setLimitAlert,
    toastMessage,
    setToastMessage,
    isLoading,
    allProducts,
    totalCount,
    flashCount,
    homepageFeaturedCount,
    filteredProducts,
    handleToggleFlashDeal,
    handleToggleHomepageFeatured,
    handleToggleSelect,
    handleSelectAll,
  } = useAdminFlashDeals();
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [viewMode, setViewMode] = useState<"table" | "card">("table");
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 12;

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  if (isLoading && allProducts.length === 0) {
    return <AdminFlashDealsSkeleton />;
  }

  return (
    <div className="space-y-4 pb-6">
      <MobileStickySearchBar
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setCurrentPage(1);
        }}
        placeholder="Search by name, SKU, brand..."
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          className={cn(
            "fixed top-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl px-4 py-3 shadow-xl text-xs font-bold transition-all animate-in fade-in slide-in-from-top-3",
            toastMessage.type === "success"
              ? "bg-emerald-600 text-white"
              : toastMessage.type === "error"
              ? "bg-rose-600 text-white"
              : "bg-zinc-900 text-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
          )}
        >
          {toastMessage.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertTriangle className="h-4 w-4 shrink-0" />
          )}
          <span>{toastMessage.text}</span>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="ml-2 hover:opacity-75 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Limit Warning Modal (Max 12 Reached) */}
      {limitAlert.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-md rounded-3xl bg-card border border-amber-500/30 p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-600 dark:text-amber-400 shrink-0">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-black text-foreground">
                  Homepage Limit Reached (12/12)
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Maximum 12 products can be featured on Homepage Flash Deals
                </p>
              </div>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              You already have <strong className="text-foreground">12 products</strong> featured on the homepage Flash Deals carousel. To feature{" "}
              <span className="font-bold text-amber-600 dark:text-amber-400">"{limitAlert.productName}"</span>, please unfeature an existing product first.
            </p>

            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/20 p-3 text-[11px] text-amber-700 dark:text-amber-300">
              💡 <strong>Storefront Rule:</strong> The homepage flash deal card is optimized for exactly 12 high-converting items with direct BD express courier. Other items will still appear on the dedicated <Link href={ROUTES.FLASH_DEALS} target="_blank" className="underline font-bold">/flash-deals</Link> page.
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setLimitAlert({ isOpen: false, productName: "" })}
                className="rounded-xl bg-secondary px-4 py-2 text-xs font-bold text-foreground hover:bg-secondary/80 transition-colors cursor-pointer"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Page Header */}
      <div className="hidden md:flex md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-border/60">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            Flash Deals Management
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Control active discounts, toggle homepage highlights, and configure limited-time promotions.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <Link
            href={ROUTES.FLASH_DEALS}
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-xl bg-muted/60 hover:bg-muted px-3.5 py-2 text-xs font-semibold text-foreground transition-colors shrink-0"
          >
            <span>Preview Storefront Deals</span>
            <ExternalLink className="h-3.5 w-3.5 text-amber-500" />
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <DealsKpiGrid
        totalCount={totalCount}
        flashCount={flashCount}
        homepageFeaturedCount={homepageFeaturedCount}
      />

      {/* Toolbar: Search & Filter Tabs */}
      <div className="hidden md:flex sticky top-16 z-20 px-4 py-3 bg-card/90 backdrop-blur-xl border-none rounded-2xl admin-surface items-center justify-between gap-3 transition-all">
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-muted/50 border border-border/60">
          <button
            type="button"
            onClick={() => {
              setFilterMode("all");
              setCurrentPage(1);
            }}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer",
              filterMode === "all"
                ? "bg-card text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            All Products ({totalCount})
          </button>
          <button
            type="button"
            onClick={() => {
              setFilterMode("flash");
              setCurrentPage(1);
            }}
            className={cn(
              "flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer",
              filterMode === "flash"
                ? "bg-amber-500 text-zinc-950 shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Zap className="h-3 w-3" />
            <span>In Flash Deals ({flashCount})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setFilterMode("featured");
              setCurrentPage(1);
            }}
            className={cn(
              "flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
              filterMode === "featured"
                ? "bg-amber-500 text-zinc-950 shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Flame className="h-3 w-3" />
            <span>Featured on Homepage ({homepageFeaturedCount}/{MAX_HOMEPAGE_FEATURED})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setFilterMode("regular");
              setCurrentPage(1);
            }}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer",
              filterMode === "regular"
                ? "bg-card text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Regular Catalog ({totalCount - flashCount})
          </button>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name, SKU, brand..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="h-10 w-full rounded-xl bg-muted/40 pl-10 pr-8 text-xs font-medium text-foreground placeholder:text-muted-foreground/60 focus:bg-background focus:ring-1.5 focus:ring-amber-500/40 focus:outline-none transition-all"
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

          <div className="flex rounded-xl bg-muted/50 p-1 border border-border/60">
            <button
              type="button"
              onClick={() => setViewMode("table")}
              title="Table View"
              className={cn(
                "flex items-center justify-center h-8 w-8 rounded-lg text-xs font-bold transition-all cursor-pointer",
                viewMode === "table"
                  ? "bg-background text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <List className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("card")}
              title="Card View"
              className={cn(
                "flex items-center justify-center h-8 w-8 rounded-lg text-xs font-bold transition-all cursor-pointer",
                viewMode === "card"
                  ? "bg-background text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Table, Card Grid & Mobile Cards */}
      {isLoading ? (
        <div className="py-20 flex justify-center">
          <PageLoader />
        </div>
      ) : (
        <>
          {viewMode === "table" ? (
            <FlashDealDesktopTable
              products={paginatedProducts}
              selectedIds={selectedIds}
              homepageFeaturedCount={homepageFeaturedCount}
              maxHomepageLimit={MAX_HOMEPAGE_FEATURED}
              updatingId={updatingId}
              onToggleSelect={handleToggleSelect}
              onSelectAll={handleSelectAll}
              onToggleFlashDeal={handleToggleFlashDeal}
              onToggleHomepageFeatured={handleToggleHomepageFeatured}
            />
          ) : (
            <FlashDealCardGrid
              products={paginatedProducts}
              selectedIds={selectedIds}
              updatingId={updatingId}
              onToggleSelect={handleToggleSelect}
              onToggleFlashDeal={handleToggleFlashDeal}
              onToggleHomepageFeatured={handleToggleHomepageFeatured}
            />
          )}
          <FlashDealMobileList
            products={paginatedProducts}
            selectedIds={selectedIds}
            updatingId={updatingId}
            onToggleSelect={handleToggleSelect}
            onToggleFlashDeal={handleToggleFlashDeal}
            onToggleHomepageFeatured={handleToggleHomepageFeatured}
          />
          {filteredProducts.length > 0 && (
            <AdminPagination
              currentPage={safePage}
              totalPages={totalPages}
              pageSize={PAGE_SIZE}
              totalItems={filteredProducts.length}
              itemLabel="products"
              onPageChange={setCurrentPage}
            />
          )}
        </>
      )}
      {/* Mobile Floating Filter Button & Sheet */}
      <MobileFloatingFilterFab
        onClick={() => setShowMobileFilters(true)}
        isFiltered={filterMode !== "all" || searchQuery.trim().length > 0}
      />

      <MobileFilterSheet
        open={showMobileFilters}
        onClose={() => setShowMobileFilters(false)}
        title="Filter Flash Deals"
        isFiltered={filterMode !== "all"}
        onReset={() => {
          setFilterMode("all");
          setCurrentPage(1);
        }}
      >
        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Deal Status
          </p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "all", label: `All Products (${totalCount})` },
              { id: "flash", label: `Flash Deals (${flashCount})` },
              {
                id: "featured",
                label: `Homepage (${homepageFeaturedCount}/${MAX_HOMEPAGE_FEATURED})`,
              },
              { id: "regular", label: `Regular (${totalCount - flashCount})` },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setFilterMode(
                    opt.id as "all" | "flash" | "featured" | "regular"
                  );
                  setCurrentPage(1);
                }}
                className={cn(
                  "px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                  filterMode === opt.id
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
    </div>
  );
}
