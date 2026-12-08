"use client";

import React from "react";
import { AdminPagination } from "@/components/admin/shared/AdminPagination";

export interface CategoryPaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  itemLabel?: string;
}

export function CategoryPagination({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  itemLabel = "items",
}: CategoryPaginationProps) {
  return (
    <AdminPagination
      currentPage={currentPage}
      totalPages={totalPages}
      pageSize={pageSize}
      totalItems={totalItems}
      itemLabel={itemLabel}
      onPageChange={onPageChange}
    />
  );
}
