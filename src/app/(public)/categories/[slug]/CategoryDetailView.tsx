"use client";

import React, { use } from "react";
import Link from "next/link";
import { ROUTES } from "@/constants";
import { ChevronRight } from "lucide-react";
import {
  useGetCategoryBySlugQuery,
  useGetCategoryTreeQuery,
} from "@/services/api/categories/categoryApi";
import { useGetProductsQuery } from "@/services/api/products/productApi";
import {
  CategoryDetailView as CategoryDetailViewUI,
  CategoryDetailSkeleton,
} from "@/components/categories";
import type { Category, Product } from "@/types/ecommerce.types";

interface Props {
  params: Promise<{ slug: string }>;
  initialCategory?: Category | null;
  initialProducts?: Product[];
  initialSisterCategories?: Category[];
}

export function CategoryDetailView({
  params,
  initialCategory,
  initialProducts,
  initialSisterCategories,
}: Props) {
  const { slug } = use(params);

  const hasInitialCategory = Boolean(initialCategory);
  const hasInitialProducts =
    hasInitialCategory && initialProducts !== undefined;
  const hasInitialSisters =
    hasInitialCategory && initialSisterCategories !== undefined;

  const { data: fetchedCategory, isLoading: catLoading } =
    useGetCategoryBySlugQuery(slug, { skip: hasInitialCategory });

  const category = hasInitialCategory ? initialCategory! : fetchedCategory;

  const { data: productsResponse, isLoading: prodsLoading } =
    useGetProductsQuery(
      { categoryId: category?.id },
      { skip: hasInitialProducts || !category?.id },
    );

  const { data: allCategories = [] } = useGetCategoryTreeQuery(undefined, {
    skip: hasInitialSisters,
  });

  const categoryProducts = hasInitialProducts
    ? initialProducts!
    : productsResponse?.data || [];
  const sisterCategories = hasInitialSisters
    ? initialSisterCategories!
    : allCategories.filter((c) => c.slug !== slug).slice(0, 6);

  if (
    (!hasInitialCategory && (catLoading || !category)) ||
    (!hasInitialProducts && prodsLoading)
  ) {
    return <CategoryDetailSkeleton />;
  }

  if (!category) {
    return <CategoryDetailSkeleton />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground pb-16">
      {/* ── Breadcrumb Navigation ── */}
      <div className="border-b border-border/60 bg-muted/20 py-3">
        <div className="container">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-muted-foreground"
          >
            <Link
              href={ROUTES.HOME}
              className="hover:text-foreground transition-colors"
            >
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-border" />
            <Link
              href={ROUTES.CATEGORIES}
              className="hover:text-foreground transition-colors"
            >
              Categories
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-border" />
            <span className="font-semibold text-foreground truncate">
              {category.name}
            </span>
          </nav>
        </div>
      </div>

      {/* ── Category Detail Rich Hub ── */}
      <CategoryDetailViewUI
        category={category}
        initialProducts={categoryProducts}
        sisterCategories={sisterCategories}
      />
    </div>
  );
}
