"use client";

import React from "react";
import { AdminPagination } from "@/components/admin/shared/AdminPagination";

interface ProductsPaginationProps {
  currentPage: number;
  totalPages: number;
  totalFiltered: number;
  paginatedCount: number;
  viewMode: "table" | "card";
  onPageChange: (page: number) => void;
}

export function ProductsPagination({
  currentPage,
  totalPages,
  totalFiltered,
  paginatedCount,
  onPageChange,
}: ProductsPaginationProps) {
  return (
    <AdminPagination
      currentPage={currentPage}
      totalPages={totalPages}
      totalItems={totalFiltered}
      shownCount={paginatedCount}
      itemLabel="products"
      onPageChange={onPageChange}
    />
  );
}
