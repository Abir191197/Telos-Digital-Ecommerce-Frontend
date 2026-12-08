"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  Power,
  PowerOff,
  Loader2,
  ExternalLink,
  Edit3,
  Trash2,
  Calendar,
  LayoutGrid,
} from "lucide-react";
import type { Category } from "@/types/ecommerce.types";
import { getCategoryIcon } from "@/components/categories/categoryConfig";

export interface CategoryMobileListProps {
  categories: Category[];
  getNumericId: (id: string, index: number) => string;
  formatDate: (dateStr?: string) => string;
  onEdit?: (category: Category) => void;
  onDelete: (category: Category) => void;
  onToggleStatus?: (category: Category) => void;
  togglingId?: string | null;
}

export function CategoryMobileList({
  categories,
  getNumericId,
  formatDate,
  onEdit,
  onDelete,
  onToggleStatus,
  togglingId,
}: CategoryMobileListProps) {
  return (
    <div className="block md:hidden space-y-2.5">
      {categories.map((category) => {
        const IconComponent = getCategoryIcon(category.icon);

        return (
          <div
            key={category.id}
            className="p-3.5 rounded-2xl bg-card border-none admin-card space-y-2.5"
          >
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative h-11 w-11 shrink-0 rounded-xl overflow-hidden bg-muted/40 flex items-center justify-center">
                  {category.image ? (
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  ) : (
                    <IconComponent className="h-5 w-5 text-amber-500" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h4 className="font-bold text-foreground text-sm truncate">
                      {category.name}
                    </h4>
                    {category.featured && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 text-[10px] font-semibold">
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="font-mono text-[10px] text-zinc-950 font-semibold bg-amber-500/90 px-1.5 py-0.5 rounded tabular-nums">
                      #{getNumericId(category.id, 0)}
                    </span>
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <Calendar className="h-2.5 w-2.5 opacity-60" />
                      {formatDate(category.createdAt)}
                    </span>
                  </div>
                </div>
              </div>

              <span className="text-xs font-mono font-semibold text-foreground px-2 py-0.5 rounded-lg bg-muted/50 shrink-0 tabular-nums">
                {category.itemCount || 0} items
              </span>
            </div>

            {category.description && (
              <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                {category.description}
              </p>
            )}

            {/* Actions: Big, accessible buttons */}
            <div className="flex items-center justify-between pt-2 border-t border-border/40 gap-2">
              <Link
                href={`/category/${category.slug}`}
                target="_blank"
                className="text-xs font-semibold text-muted-foreground hover:text-foreground flex items-center gap-1 py-1.5 px-2 rounded-lg"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Store</span>
              </Link>

              <div className="flex items-center gap-1.5">
                {/* Quick Status Toggle Button */}
                {onToggleStatus && (
                  <button
                    type="button"
                    onClick={() => onToggleStatus(category)}
                    disabled={togglingId === category.id}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      category.isActive !== false
                        ? "bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400"
                        : "bg-zinc-500/10 hover:bg-zinc-500/20 text-zinc-400"
                    } ${togglingId === category.id ? "opacity-60 cursor-wait" : "active:scale-95"}`}
                    title={category.isActive !== false ? "Click to Deactivate" : "Click to Activate"}
                  >
                    {togglingId === category.id ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-amber-500" />
                    ) : category.isActive !== false ? (
                      <Power className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <PowerOff className="h-3.5 w-3.5 text-zinc-400" />
                    )}
                    <span>{category.isActive !== false ? "Active" : "Inactive"}</span>
                  </button>
                )}
                <Link
                  href={`/dashboard/categories/${category.slug}/edit`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted/60 hover:bg-amber-500 text-foreground hover:text-zinc-950 text-xs font-semibold transition-colors active:scale-95"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </Link>
                <button
                  type="button"
                  onClick={() => onDelete(category)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500 text-rose-600 dark:text-rose-400 hover:text-white text-xs font-semibold transition-colors active:scale-95 cursor-pointer"
                  title="Delete Category"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
