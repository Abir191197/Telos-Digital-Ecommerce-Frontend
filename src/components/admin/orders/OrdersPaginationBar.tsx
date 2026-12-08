"use client";

import React from "react";
import { AdminPagination } from "@/components/admin/shared/AdminPagination";

interface OrdersPaginationBarProps {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function OrdersPaginationBar({
  currentPage,
  totalPages,
  totalCount,
  pageSize,
  onPageChange,
  className,
}: OrdersPaginationBarProps) {
  return (
    <AdminPagination
      currentPage={currentPage}
      totalPages={totalPages}
      pageSize={pageSize}
      totalItems={totalCount}
      itemLabel="orders"
      onPageChange={onPageChange}
      className={className}
    />
  );
}
