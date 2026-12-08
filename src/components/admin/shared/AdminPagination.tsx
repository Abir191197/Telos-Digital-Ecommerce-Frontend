"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AdminPaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize?: number;
  shownCount?: number;
  itemLabel?: string;
  onPageChange: (page: number) => void;
  className?: string;
}

function getPageNumbers(currentPage: number, totalPages: number): (number | "...")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "...", totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      "...",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
}

export function AdminPagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  shownCount,
  itemLabel = "items",
  onPageChange,
  className,
}: AdminPaginationProps) {
  if (totalItems <= 0) return null;

  const safeTotalPages = Math.max(1, totalPages);
  const safePage = Math.min(Math.max(1, currentPage), safeTotalPages);
  const pages = getPageNumbers(safePage, safeTotalPages);

  const hasRange = typeof pageSize === "number" && pageSize > 0;
  const start = hasRange ? (safePage - 1) * pageSize + 1 : 1;
  const end = hasRange ? Math.min(safePage * pageSize, totalItems) : (shownCount ?? totalItems);

  const navBtnClass =
    "h-8 px-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer bg-muted/60 text-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-muted/60";

  return (
    <div
      className={cn(
        "rounded-2xl bg-card border-none admin-surface px-4 py-2.5 flex items-center justify-between gap-3 text-xs",
        className
      )}
    >
      {/* Desktop summary */}
      <p className="hidden sm:block text-muted-foreground font-medium tabular-nums">
        {hasRange ? (
          <>
            Showing <strong className="font-semibold text-foreground">{start}</strong>–
            <strong className="font-semibold text-foreground">{end}</strong> of{" "}
            <strong className="font-semibold text-foreground">{totalItems}</strong> {itemLabel}
          </>
        ) : (
          <>
            Showing <strong className="font-semibold text-foreground">{end}</strong> of{" "}
            <strong className="font-semibold text-foreground">{totalItems}</strong> {itemLabel}
          </>
        )}
      </p>

      {/* Mobile summary */}
      <p className="sm:hidden text-muted-foreground font-medium tabular-nums">
        {safeTotalPages > 1 ? (
          <>
            Page <strong className="font-semibold text-foreground">{safePage}</strong> of{" "}
            <strong className="font-semibold text-foreground">{safeTotalPages}</strong>
          </>
        ) : (
          <>
            <strong className="font-semibold text-foreground">{totalItems}</strong> {itemLabel}
          </>
        )}
      </p>

      {safeTotalPages > 1 && (
        <>
          {/* Mobile compact controls */}
          <div className="flex sm:hidden items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => onPageChange(Math.max(1, safePage - 1))}
              className={navBtnClass}
              aria-label="Previous page"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Prev</span>
            </button>

            <button
              type="button"
              disabled={safePage >= safeTotalPages}
              onClick={() => onPageChange(Math.min(safeTotalPages, safePage + 1))}
              className={navBtnClass}
              aria-label="Next page"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Desktop smart ellipsis controls */}
          <div className="hidden sm:flex items-center gap-1">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => onPageChange(Math.max(1, safePage - 1))}
              className={navBtnClass}
              aria-label="Previous page"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Prev</span>
            </button>

            <div className="flex items-center gap-1 px-1">
              {pages.map((p, idx) => {
                if (p === "...") {
                  return (
                    <span
                      key={`ellipsis-${idx}`}
                      className="h-8 w-6 flex items-center justify-center text-muted-foreground font-medium select-none"
                    >
                      ...
                    </span>
                  );
                }

                const isActive = safePage === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => onPageChange(p)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "h-8 min-w-8 px-2 rounded-xl text-xs tabular-nums transition-colors cursor-pointer",
                      isActive
                        ? "bg-amber-500 text-zinc-950 font-semibold"
                        : "font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {p}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={safePage >= safeTotalPages}
              onClick={() => onPageChange(Math.min(safeTotalPages, safePage + 1))}
              className={navBtnClass}
              aria-label="Next page"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
