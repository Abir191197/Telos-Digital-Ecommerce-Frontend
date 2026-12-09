"use client";

import React from "react";
import { useGetCategoryTreeQuery } from "@/services/api/categories/categoryApi";
import { useGetProductsQuery } from "@/services/api/products/productApi";
import { CategoriesView, CategoriesPageSkeleton } from "@/components/categories";

export function CategoriesPageView() {
  const { data: categories = [], isLoading: catsLoading } = useGetCategoryTreeQuery();
  const { data: productsResponse } = useGetProductsQuery({
    sortBy: "createdAt",
    sortOrder: "desc",
    limit: 5,
  });

  const popularProducts = productsResponse?.data || [];

  if (catsLoading) {
    return <CategoriesPageSkeleton />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-6 sm:pt-8 pb-20">
      {/* ── Client View with Filters, Subcategories & Popular Rail ── */}
      <CategoriesView
        categories={categories}
        popularProducts={popularProducts}
      />
    </div>
  );
}
