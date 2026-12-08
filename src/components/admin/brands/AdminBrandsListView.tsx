"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  LayoutGrid,
  Table as TableIcon,
  CheckCircle2,
  Award,
  X,
  Sparkles,
  Package,
} from "lucide-react";
import { KpiCard } from "@/components/admin/dashboard/KpiCard";
import { useGetBrandsQuery, useDeleteBrandMutation, useUpdateBrandMutation } from "@/services/api/brands/brandApi";
import type { Brand } from "@/types/ecommerce.types";
import {
  ProductConfirmDialog,
  type ConfirmationDialogState,
} from "@/components/admin/products/ProductConfirmDialog";
import { AdminBrandsSkeleton } from "./AdminBrandsSkeleton";
import { BrandCardGrid } from "./BrandCardGrid";
import { BrandDesktopTable } from "./BrandDesktopTable";
import { BrandMobileList } from "./BrandMobileList";
import { CategoryPagination } from "@/components/admin/categories/CategoryPagination";
import { MobileStickySearchBar } from "@/components/admin/shared/MobileStickySearchBar";
import { MobileFilterSheet } from "@/components/admin/shared/MobileFilterSheet";
import { MobileFloatingFilterFab } from "@/components/admin/shared/MobileFloatingFilterFab";

export function AdminBrandsListView() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterFeatured, setFilterFeatured] = useState<"all" | "featured">("all");
  const [viewMode, setViewMode] = useState<"card" | "table">("table");
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const PAGE_SIZE = 8;

  const { data, isLoading } = useGetBrandsQuery({
    page: currentPage,
    limit: PAGE_SIZE,
    searchTerm: searchTerm || undefined,
    isFeaturedMarquee: filterFeatured === "featured" ? true : undefined,
  });

  const [deleteBrand] = useDeleteBrandMutation();
  const [updateBrand] = useUpdateBrandMutation();
  const [togglingBrandId, setTogglingBrandId] = useState<string | null>(null);

  const brands = data?.data || [];
  const totalItems = data?.meta?.total || 0;
  const totalPages = data?.meta?.totalPage || 1;


  // Confirmation Dialog State
  const [confirmDialog, setConfirmDialog] = useState<ConfirmationDialogState>({
    isOpen: false,
    title: "",
    message: "",
    confirmLabel: "",
    variant: "danger",
    onConfirm: () => {},
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterFeatured]);

  const getNumericBrandId = (id: string, index: number) => {
    const matches = id.match(/\d+/g);
    if (matches && matches.length > 0) {
      const numStr = matches.join("");
      return numStr.length > 6 ? numStr.slice(-5) : numStr;
    }
    const hash = id.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return String(1000 + (hash % 9000));
  };

  const formatBrandDate = (dateStr?: string) => {
    if (!dateStr) return "Sep 12, 2026";
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return "Sep 12, 2026";
      return d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return "Sep 12, 2026";
    }
  };


  const handleToggleBrandStatus = async (brand: Brand) => {
    const nextStatus = brand.isActive === false;
    setTogglingBrandId(brand.id);
    try {
      await updateBrand({
        id: brand.id,
        payload: {
          name: brand.name,
          isActive: nextStatus,
        },
      }).unwrap();
      showToast(`Brand "${brand.name}" is now ${nextStatus ? "Active" : "Inactive"}`);
    } catch (err: any) {
      showToast(err?.data?.message || err?.message || "Failed to update brand status");
    } finally {
      setTogglingBrandId(null);
    }
  };

  const handleDeleteRequest = (brand: Brand) => {
    setConfirmDialog({
      isOpen: true,
      title: "Delete Brand?",
      message: `Are you sure you want to permanently delete "${brand.name}"? Linked products will remain in store.`,
      confirmLabel: "Delete Brand",
      variant: "danger",
      onConfirm: async () => {
        try {
          await deleteBrand(brand.id).unwrap();
          setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
          showToast(`Brand "${brand.name}" removed successfully.`);
        } catch (error) {
          console.error("Failed to delete brand:", error);
        }
      },
    });
  };

  if (isLoading) {
    return <AdminBrandsSkeleton />;
  }

  return (
    <div className="w-full space-y-4 pb-6">
      <MobileStickySearchBar
        searchQuery={searchTerm}
        onSearchChange={setSearchTerm}
        placeholder="Search brands or tags..."
        addHref="/dashboard/brands/create"
        addLabel="Add"
      />

      {/* Toast Alert */}
      {toastMessage && (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-emerald-800 dark:text-emerald-300 flex items-center gap-2.5 animate-in fade-in slide-in-from-top-2 text-xs font-semibold">
          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header (Hidden on mobile) */}
      <div className="hidden md:flex md:flex-row md:items-center justify-between gap-4 border-b border-border/60 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
              Manage Brands
            </h1>
            <span className="text-xs text-muted-foreground font-medium tabular-nums">
              &bull; {totalItems} Total
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Manage brand partners, storefront marquee highlights, and catalog visibility.
          </p>
        </div>

        <Link
          href="/dashboard/brands/create"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-semibold shadow-xs active:scale-95 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Create Brand</span>
        </Link>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <KpiCard
          title="Total Brands"
          rawValue={totalItems}
          change="Registered partners"
          isPositive={true}
          icon={Award}
        />
        <KpiCard
          title="Active (Page)"
          rawValue={brands.filter((b) => b.isActive !== false).length}
          change="Visible on store"
          isPositive={true}
          icon={CheckCircle2}
        />
        <KpiCard
          title="Marquee Spotlight"
          rawValue={brands.filter((b) => b.isFeaturedMarquee).length}
          change="Featured on homepage"
          isPositive={true}
          icon={Sparkles}
        />
        <KpiCard
          title="Brand Products (Page)"
          rawValue={brands.reduce(
            (sum, b) => sum + (b._count?.products ?? b.itemCount ?? 0),
            0
          )}
          change="Catalog items"
          isPositive={true}
          icon={Package}
        />
      </div>

      {/* Search Bar & Filters (Desktop/Tablet) */}
      <div className="hidden md:flex sticky top-16 z-20 px-4 py-3 bg-card/90 backdrop-blur-xl border-none rounded-2xl admin-surface items-center justify-between gap-3 transition-all">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search brands or tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-10 w-full rounded-xl bg-muted/40 pl-10 pr-8 text-xs sm:text-sm font-medium text-foreground placeholder:text-muted-foreground/60 focus:bg-background focus:ring-1.5 focus:ring-amber-500/40 focus:outline-none transition-all"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Filter Pills + View Switcher */}
        <div className="flex items-center gap-2.5 flex-wrap justify-end">
          {/* Featured / All filter */}
          <div className="flex rounded-xl bg-muted/40 p-1 border border-border/60 text-xs">
            <button
              type="button"
              onClick={() => setFilterFeatured("all")}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                filterFeatured === "all"
                  ? "bg-background text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              All ({totalItems})
            </button>
            <button
              type="button"
              onClick={() => setFilterFeatured("featured")}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                filterFeatured === "featured"
                  ? "bg-background text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Featured
            </button>
          </div>

          {/* Card / Table View Toggle */}
          <div className="flex rounded-xl bg-muted/40 p-1 border border-border/60 text-xs">
            <button
              type="button"
              onClick={() => setViewMode("card")}
              title="Card View"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                viewMode === "card"
                  ? "bg-background text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Cards</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              title="Table View"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                viewMode === "table"
                  ? "bg-background text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <TableIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Table</span>
            </button>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {brands.length === 0 ? (
        <div className="rounded-3xl border-none bg-card p-12 text-center space-y-3 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.06),0_20px_50px_-10px_rgba(0,0,0,0.04)] dark:shadow-[0_10px_35px_-5px_rgba(0,0,0,0.5),0_25px_60px_-10px_rgba(0,0,0,0.4)]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
            <Award className="h-6 w-6" />
          </div>
          <p className="text-sm font-bold text-foreground">No brands found</p>
          <p className="text-xs text-muted-foreground max-w-sm mx-auto">
            Try adjusting your search criteria or register a new brand partner.
          </p>
          <Link
            href="/dashboard/brands/create"
            className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Create Brand</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Mobile view: Mobile List */}
          <div className="block md:hidden">
            <BrandMobileList
              brands={brands}
              onDelete={handleDeleteRequest}
            />
          </div>

          {/* Desktop & Tablet view: Respects Card / Table toggle */}
          <div className="hidden md:block">
            {viewMode === "card" ? (
              <BrandCardGrid
                brands={brands}
                onDelete={handleDeleteRequest}
              />
            ) : (
              <BrandDesktopTable
                brands={brands}
                currentPage={currentPage}
                pageSize={PAGE_SIZE}
                activeMenuId={activeMenuId}
                setActiveMenuId={setActiveMenuId}
                getNumericId={getNumericBrandId}
                formatDate={formatBrandDate}
                onDelete={handleDeleteRequest}
                onToggleStatus={handleToggleBrandStatus}
                togglingId={togglingBrandId}
              />
            )}
          </div>

          {/* Pagination */}
          {brands.length > 0 && (
            <CategoryPagination
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={PAGE_SIZE}
              totalItems={totalItems}
              itemLabel="brands"
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      )}

      {/* Mobile Floating Filter Button & Sheet */}
      <MobileFloatingFilterFab
        onClick={() => setShowMobileFilters(true)}
        isFiltered={filterFeatured !== "all" || searchTerm.trim().length > 0}
      />

      <MobileFilterSheet
        open={showMobileFilters}
        onClose={() => setShowMobileFilters(false)}
        title="Filter Brands"
        isFiltered={filterFeatured !== "all"}
        onReset={() => setFilterFeatured("all")}
      >
        <div className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            Display Scope
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setFilterFeatured("all")}
              className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                filterFeatured === "all"
                  ? "bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-400"
                  : "bg-muted/40 border-border/50 text-foreground"
              }`}
            >
              All ({totalItems})
            </button>
            <button
              type="button"
              onClick={() => setFilterFeatured("featured")}
              className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                filterFeatured === "featured"
                  ? "bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-400"
                  : "bg-muted/40 border-border/50 text-foreground"
              }`}
            >
              Featured
            </button>
          </div>
        </div>
      </MobileFilterSheet>

      {/* Confirmation Dialog */}
      <ProductConfirmDialog
        dialog={confirmDialog}
        onClose={() => setConfirmDialog((prev) => ({ ...prev, isOpen: false }))}
      />
    </div>
  );
}
