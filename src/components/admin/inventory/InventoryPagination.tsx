"use client";

import React from "react";
import { AdminPagination } from "@/components/admin/shared/AdminPagination";

interface InventoryPaginationProps {
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}

export function InventoryPagination({
  currentPage,
  totalPages,
  itemsPerPage,
  totalItems,
  onPageChange,
}: InventoryPaginationProps) {
  return (
    <AdminPagination
      currentPage={currentPage}
      totalPages={totalPages}
      pageSize={itemsPerPage}
      totalItems={totalItems}
      itemLabel="items"
      onPageChange={onPageChange}
    />
  );
}
