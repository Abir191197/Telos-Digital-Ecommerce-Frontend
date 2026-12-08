"use client";

import React from "react";
import { MobileStickySearchBar } from "@/components/admin/shared/MobileStickySearchBar";

interface ProductsMobileSearchBarProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onResetPage: () => void;
}

export function ProductsMobileSearchBar({
  searchQuery,
  setSearchQuery,
  onResetPage,
}: ProductsMobileSearchBarProps) {
  return (
    <MobileStickySearchBar
      searchQuery={searchQuery}
      onSearchChange={(val) => {
        setSearchQuery(val);
        onResetPage();
      }}
      placeholder="Search products, SKUs, categories..."
      addHref="/dashboard/products/create"
      addLabel="Add"
    />
  );
}
