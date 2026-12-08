"use client";

import React from "react";
import { AdminPagination } from "@/components/admin/shared/AdminPagination";

export interface PaymentPaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}

export function PaymentPagination({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
}: PaymentPaginationProps) {
  return (
    <AdminPagination
      currentPage={currentPage}
      totalPages={totalPages}
      pageSize={pageSize}
      totalItems={totalItems}
      itemLabel="payments"
      onPageChange={onPageChange}
    />
  );
}
