import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/constants";
import type { Category } from "@/types/ecommerce.types";
import { getCategoryIcon } from "./megaMenuConfig";

interface MegaMenuCategoryListProps {
  categories: Category[];
  activeCategorySlug: string;
  onSelectCategory: (slug: string) => void;
  onClose: () => void;
}

export function MegaMenuCategoryList({
  categories,
  activeCategorySlug,
  onSelectCategory,
  onClose,
}: MegaMenuCategoryListProps) {
  return (
    <div
      className="md:col-span-3 flex flex-col bg-card overflow-hidden"
      style={{ maxHeight: "456px" }}
    >
      <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-3 border-b border-border/70 shrink-0">
        <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          Departments
        </span>
        <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-semibold text-muted-foreground tabular-nums">
          {categories.length}
        </span>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto p-3 space-y-1 scrollbar-thin scrollbar-thumb-muted-foreground/20">
        {categories.map((cat) => {
          const IconComponent = getCategoryIcon(cat.icon);
          const isActive = cat.slug === activeCategorySlug;

          return (
            <Link
              key={cat.id}
              href={ROUTES.CATEGORY_DETAIL(cat.slug)}
              onMouseEnter={() => onSelectCategory(cat.slug)}
              onFocus={() => onSelectCategory(cat.slug)}
              onClick={onClose}
              className={cn(
                "group flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-[13px] transition-colors",
                isActive
                  ? "bg-[#18181b] text-white dark:bg-zinc-800 font-semibold"
                  : "text-foreground hover:bg-secondary/80"
              )}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <IconComponent
                  className={cn(
                    "h-4 w-4 shrink-0 transition-colors",
                    isActive
                      ? "text-amber-400"
                      : "text-muted-foreground group-hover:text-foreground"
                  )}
                />
                <span className="truncate">{cat.name}</span>
              </span>
              <span
                className={cn(
                  "text-[11px] font-semibold rounded-full px-2 py-0.5 shrink-0 tabular-nums transition-colors",
                  isActive
                    ? "bg-white/15 text-white"
                    : "bg-secondary text-muted-foreground group-hover:text-foreground"
                )}
              >
                {cat.itemCount}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
