"use client";

import React from "react";
import Link from "next/link";
import { AppImage } from "@/components/shared";
import { m } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/constants";
import type { Category } from "@/types/ecommerce.types";
import { getCategoryIcon } from "./categoryConfig";

interface CategoryCardItemProps {
  category: Category;
  index: number;
}

export function CategoryCardItem({ category, index }: CategoryCardItemProps) {
  const IconComponent = getCategoryIcon(category.icon);

  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: Math.min((index % 10) * 0.03, 0.3),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="h-full"
    >
      <Link
        href={ROUTES.CATEGORY_DETAIL(category.slug)}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-card storefront-card hover:-translate-y-1 transition-all duration-300"
      >
        {/* Visual Category Cover Image */}
        <div className="relative h-32 sm:h-36 w-full overflow-hidden bg-secondary/50 border-b border-border/50">
          <AppImage
            src={category.image}
            alt={category.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            fallbackIconSize={32}
          />

          {/* Floating Category Icon Chip */}
          <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl bg-card/90 dark:bg-zinc-900/85 backdrop-blur-md shadow-xs">
            <IconComponent className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-700 dark:text-amber-400" />
          </div>
        </div>

        {/* Compact Body: Title + Count + Circular Arrow */}
        <div className="flex flex-1 flex-col justify-between gap-2.5 p-3 sm:p-4">
          <h3 className="text-sm sm:text-[15px] font-bold leading-snug text-foreground tracking-tight transition-colors group-hover:text-amber-700 dark:group-hover:text-amber-400 line-clamp-1">
            {category.name}
          </h3>

          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-muted-foreground tabular-nums">
              {category.itemCount} products
            </span>
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground transition-colors duration-200 group-hover:bg-amber-500 group-hover:text-zinc-950">
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </m.div>
  );
}
