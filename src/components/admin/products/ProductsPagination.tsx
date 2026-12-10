"use client";

import React from "react";
import { AdminPagination } from "@/components/admin/shared/AdminPagination";

interface ProductsPaginationProps {
  currentPage: number;
  totalPages: number;
  totalFiltered: number;
  pageSize?: number;
  paginatedCount: number;
  viewMode: "table" | "card";
  onPageChange: (page: number) => void;
}

export function ProductsPagination({
  currentPage,
  totalPages,
  totalFiltered,
  pageSize,
  paginatedCount,
  onPageChange,
}: ProductsPaginationProps) {
  return (
    <AdminPagination
      currentPage={currentPage}
      totalPages={totalPages}
      totalItems={totalFiltered}
      pageSize={pageSize}
      shownCount={paginatedCount}
      itemLabel="products"
      onPageChange={onPageChange}
    />
  );
}
