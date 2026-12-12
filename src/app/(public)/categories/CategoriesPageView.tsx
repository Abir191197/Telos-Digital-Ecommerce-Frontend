"use client";

import React from "react";
import { useGetCategoryTreeQuery } from "@/services/api/categories/categoryApi";
import { useGetProductsQuery } from "@/services/api/products/productApi";
import { CategoriesView, CategoriesPageSkeleton } from "@/components/categories";
import type { Category, Product } from "@/types/ecommerce.types";

interface CategoriesPageViewProps {
  initialCategories?: Category[];
  initialPopularProducts?: Product[];
}

export function CategoriesPageView({
  initialCategories,
  initialPopularProducts,
}: CategoriesPageViewProps) {
  const hasInitialCategories = Boolean(
    initialCategories && initialCategories.length > 0,
  );
  const hasInitialPopular =
    hasInitialCategories && initialPopularProducts !== undefined;

  const { data: fetchedCategories = [], isLoading: catsLoading } =
    useGetCategoryTreeQuery(undefined, { skip: hasInitialCategories });

  const { data: productsResponse, isLoading: prodsLoading } =
    useGetProductsQuery(
      { sortBy: "createdAt", sortOrder: "desc", limit: 5 },
      { skip: hasInitialPopular },
    );

  const categories = hasInitialCategories
    ? initialCategories!
    : fetchedCategories;
  const popularProducts = hasInitialPopular
    ? initialPopularProducts!
    : productsResponse?.data || [];

  if (!hasInitialCategories && (catsLoading || prodsLoading)) {
    return <CategoriesPageSkeleton />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-6 sm:pt-8 pb-16">
      {/* ── Client View with Filters, Subcategories & Popular Rail ── */}
      <CategoriesView
        categories={categories}
        popularProducts={popularProducts}
      />
    </div>
  );
}
