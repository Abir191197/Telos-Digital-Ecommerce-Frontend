"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  LayoutGrid,
  Table as TableIcon,
  CheckCircle2,
  FolderTree,
  X,
  AlertOctagon,
  Sparkles,
  Layers,
  Package,
} from "lucide-react";
import { KpiCard } from "@/components/admin/dashboard/KpiCard";
import type { Category } from "@/types/ecommerce.types";
import {
  useDeleteCategoryMutation,
  useGetCategoriesQuery,
  useUpdateCategoryMutation,
} from "@/services/api/categories/categoryApi";
import { AdminCategoriesSkeleton } from "./AdminCategoriesSkeleton";
import { CategoryDesktopTable } from "./CategoryDesktopTable";
import { CategoryMobileList } from "./CategoryMobileList";
import { CategoryCardGrid } from "./CategoryCardGrid";
import { CategoryPagination } from "./CategoryPagination";
import {
  ProductConfirmDialog,
  type ConfirmationDialogState,
} from "@/components/admin/products/ProductConfirmDialog";
import { MobileStickySearchBar } from "@/components/admin/shared/MobileStickySearchBar";
import { MobileFilterSheet } from "@/components/admin/shared/MobileFilterSheet";
import { MobileFloatingFilterFab } from "@/components/admin/shared/MobileFloatingFilterFab";

export interface AdminCategoriesListViewProps {
  onSwitchToCreate?: () => void;
}

export function AdminCategoriesListView({ onSwitchToCreate }: AdminCategoriesListViewProps = {}) {
  const { data: categoriesResponse, isLoading, isError } = useGetCategoriesQuery({
    limit: 100,
  });
  const [deleteCategory] = useDeleteCategoryMutation();
  const [updateCategory] = useUpdateCategoryMutation();
  const [togglingCategoryId, setTogglingCategoryId] = useState<string | null>(null);
  const categories = categoriesResponse?.data || [];
  const [searchTerm, setSearchTerm] = useState("");
  const [filterFeatured, setFilterFeatured] = useState<"all" | "featured">("all");
  const [viewMode, setViewMode] = useState<"table" | "card">("table");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);


  // Confirmation Dialog State
  const [confirmDialog, setConfirmDialog] = useState<ConfirmationDialogState>({
    isOpen: false,
    title: "",
    message: "",
    confirmLabel: "",
    variant: "danger",
    onConfirm: () => {},
  });

  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 10;

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const filteredCategories = categories.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.slug.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.description && c.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchFeatured = filterFeatured === "all" || c.featured;
    return matchSearch && matchFeatured;
  });

  // Reset to page 1 whenever filters or search change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filterFeatured]);

  const totalPages = Math.max(1, Math.ceil(filteredCategories.length / PAGE_SIZE));
  const paginatedCategories = filteredCategories.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const getNumericCategoryId = (id: string, index: number) => {
    // If id already has numbers (e.g. cat-172644..., cat-001, etc.)
    const matches = id.match(/\d+/g);
    if (matches && matches.length > 0) {
      const numStr = matches.join("");
      // If reasonable length, return numeric id, or last 4-6 digits
      return numStr.length > 6 ? numStr.slice(-5) : numStr;
    }
    // For string seed IDs like "cat-smartphones", create consistent deterministic 4-digit number
    const hash = id.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return String(1000 + (hash % 9000));
  };

  const formatCategoryDate = (dateStr?: string) => {
    if (!dateStr) return "Sep 12, 2026"; // Consistent default for seed categories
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


  const handleToggleCategoryStatus = async (category: Category) => {
    const nextStatus = category.isActive === false;
    setTogglingCategoryId(category.id);
    try {
      await updateCategory({
        id: category.id,
        payload: {
          name: category.name,
          isActive: nextStatus,
        },
      }).unwrap();
      showToast(`Category "${category.name}" is now ${nextStatus ? "Active" : "Inactive"}`);
    } catch (err: any) {
      showToast(err?.data?.message || err?.message || "Failed to update category status");
    } finally {
      setTogglingCategoryId(null);
    }
  };

  const handleDeleteRequest = (category: Category) => {
    setConfirmDialog({
      isOpen: true,
      title: "Delete Category?",
      message: `Are you sure you want to delete "${category.name}" (/category/${category.slug})? If it has active child categories, the backend will block the delete.`,
      confirmLabel: "Delete Category",
      variant: "danger",
      onConfirm: async () => {
        try {
          await deleteCategory(category.id).unwrap();
          setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
          showToast(`Category "${category.name}" removed successfully.`);
        } catch {
          setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
          showToast(`Could not delete "${category.name}". Move child categories first.`);
        }
      },
    });
  };

  if (isLoading) {
    return <AdminCategoriesSkeleton />;
  }

  if (isError) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center p-8 rounded-3xl bg-card border border-rose-500/20 my-6 space-y-3">
        <div className="p-3 rounded-2xl bg-rose-500/10 text-rose-500">
          <AlertOctagon className="h-6 w-6" />
        </div>
        <h3 className="text-base font-extrabold text-foreground">
          Categories Could Not Be Loaded
        </h3>
        <p className="text-xs text-muted-foreground max-w-sm">
          Please check your admin connection or session and refresh the page.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-4 pb-6">
      <MobileStickySearchBar
        searchQuery={searchTerm}
        onSearchChange={setSearchTerm}
        placeholder="Search categories..."
        addHref={onSwitchToCreate ? undefined : "/dashboard/create-category"}
        onAddClick={onSwitchToCreate}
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
              Manage Categories
            </h1>
            <span className="text-xs text-muted-foreground font-medium tabular-nums">
              &bull; {categories.length} Total
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">
            Organize catalog taxonomy, nested subcategories, and storefront highlights.
          </p>
        </div>

        <Link
          href="/dashboard/create-category"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-semibold shadow-xs active:scale-95 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Create Category</span>
        </Link>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <KpiCard
          title="Total Categories"
          rawValue={categories.length}
          change="Storefront aisles"
          isPositive={true}
          icon={FolderTree}
        />
        <KpiCard
          title="Featured Aisles"
          rawValue={categories.filter((c) => c.featured).length}
          change="Highlighted on home"
          isPositive={true}
          icon={Sparkles}
        />
        <KpiCard
          title="Subcategories"
          rawValue={categories.reduce(
            (sum, c) =>
              sum + (c.subcategories?.length ?? c.subCategories?.length ?? 0),
            0
          )}
          change="Nested sections"
          isPositive={true}
          icon={Layers}
        />
        <KpiCard
          title="Catalog Items"
          rawValue={categories.reduce((sum, c) => sum + (c.itemCount || 0), 0)}
          change="Linked products"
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
            placeholder="Search categories..."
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
              All ({categories.length})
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
              Featured ({categories.filter((c) => c.featured).length})
            </button>
          </div>

          {/* Table / Card View Toggle */}
          <div className="flex rounded-xl bg-muted/40 p-1 border border-border/60 text-xs">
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
              <span className="hidden sm:inline">Card</span>
            </button>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredCategories.length === 0 ? (
        <div className="rounded-3xl border-none bg-card p-12 text-center space-y-3 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.06),0_20px_50px_-10px_rgba(0,0,0,0.04)] dark:shadow-[0_10px_35px_-5px_rgba(0,0,0,0.5),0_25px_60px_-10px_rgba(0,0,0,0.4)]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
            <FolderTree className="h-6 w-6" />
          </div>
          <p className="text-sm font-bold text-foreground">No categories found</p>
          <p className="text-xs text-muted-foreground max-w-sm mx-auto">
            Try adjusting your search criteria or create a new category entry.
          </p>
          <Link
            href="/dashboard/create-category"
            className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Create Category</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Mobile view: Always Card View */}
          <div className="block md:hidden">
            <CategoryCardGrid
              categories={paginatedCategories}
              getNumericId={getNumericCategoryId}
              formatDate={formatCategoryDate}
              onDelete={handleDeleteRequest}
              onToggleStatus={handleToggleCategoryStatus}
              togglingId={togglingCategoryId}
            />
          </div>

          {/* Desktop view: Respects Table / Card toggle */}
          <div className="hidden md:block">
            {viewMode === "table" ? (
              <CategoryDesktopTable
                categories={paginatedCategories}
                currentPage={currentPage}
                pageSize={PAGE_SIZE}
                activeMenuId={activeMenuId}
                setActiveMenuId={setActiveMenuId}
                getNumericId={getNumericCategoryId}
                formatDate={formatCategoryDate}
                onDelete={handleDeleteRequest}
                onToggleStatus={handleToggleCategoryStatus}
                togglingId={togglingCategoryId}
              />
            ) : (
              <CategoryCardGrid
                categories={paginatedCategories}
                getNumericId={getNumericCategoryId}
                formatDate={formatCategoryDate}
                onDelete={handleDeleteRequest}
                onToggleStatus={handleToggleCategoryStatus}
                togglingId={togglingCategoryId}
              />
            )}
          </div>

          {/* Shared Pagination Footer */}
          {filteredCategories.length > 0 && (
            <CategoryPagination
              currentPage={currentPage}
              totalPages={totalPages}
              pageSize={PAGE_SIZE}
              totalItems={filteredCategories.length}
              itemLabel="categories"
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
        title="Filter Categories"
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
              All ({categories.length})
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
              Featured ({categories.filter((c) => c.featured).length})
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
