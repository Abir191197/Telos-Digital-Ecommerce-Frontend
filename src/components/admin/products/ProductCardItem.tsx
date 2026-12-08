"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ProductImageDisplay } from "@/components/shared";
import { CheckSquare, Square, ExternalLink, Edit3, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Product } from "@/types/ecommerce.types";

interface ProductCardItemProps {
  product: Product;
  isSelected: boolean;
  isMenuOpen: boolean;
  onToggleSelect: (id: string) => void;
  onToggleMenu: (id: string) => void;
  onOpenEdit: (product: Product) => void;
  onRequestDelete: (product: Product) => void;
  onManageMobile: (product: Product) => void;
}

function formatDate(dateStr?: string) {
  if (!dateStr) return "-";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return "-";
    return d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "-";
  }
}

function formatShortTitle(title: string, wordLimit = 12): string {
  if (!title) return "";
  const words = title.trim().split(/\s+/);
  if (words.length <= wordLimit) return title;
  return words.slice(0, wordLimit).join(" ") + "...";
}

export function ProductCardItem({
  product,
  isSelected,
  onToggleSelect,
  onRequestDelete,
}: ProductCardItemProps) {
  const sellingPrice = Number(product.price) || 0;
  const costPrice =
    product.costPrice !== undefined && product.costPrice !== null
      ? Number(product.costPrice)
      : (product as any).costPrice !== undefined
      ? Number((product as any).costPrice)
      : null;
  const subCat = product.subCategoryName || (product as any).subCategory?.name;
  const brandName = product.brand || (product as any).brand?.name || "Brand";

  return (
    <div
      className={cn(
        "group relative rounded-2xl border-none bg-card p-3.5 sm:p-4 admin-card flex flex-col justify-between gap-2.5",
        isSelected && "ring-2 ring-amber-500 bg-amber-500/[0.02]"
      )}
    >
      {/* 📱 MOBILE VIEW: Clean Compact Horizontal Card Layout 📱 */}
      <div className="flex flex-col md:hidden gap-2.5">
        <div className="flex gap-3 items-start">
          {/* Left: Square Thumbnail with Corner Checkbox & Stock Tag */}
          <div className="relative h-18 w-18 rounded-xl overflow-hidden bg-muted/40 shrink-0">
            <Link
              href={`/products/${product.slug}`}
              className="block h-full w-full cursor-pointer"
              title="View live product"
            >
              <ProductImageDisplay
                src={product.thumbnail}
                alt={product.name}
                fill
                className="object-cover"
                sizes="72px"
                fallbackIconSize={20}
              />
            </Link>

            <button
              type="button"
              onClick={() => onToggleSelect(product.id)}
              className="absolute top-1 left-1 z-10 p-1 rounded-lg bg-black/45 backdrop-blur-xs text-white/90 hover:text-amber-400 cursor-pointer transition-colors"
              aria-label="Select product"
            >
              {isSelected ? (
                <CheckSquare className="h-3.5 w-3.5 text-amber-400 fill-amber-400/30" />
              ) : (
                <Square className="h-3.5 w-3.5" />
              )}
            </button>

            {product.stock <= 0 ? (
              <span className="absolute inset-x-0 bottom-0 py-0.5 text-center text-[9px] font-semibold bg-rose-600/90 text-white">
                Out
              </span>
            ) : product.stock <= 5 ? (
              <span className="absolute inset-x-0 bottom-0 py-0.5 text-center text-[9px] font-semibold bg-amber-600/90 text-white">
                Low
              </span>
            ) : null}
          </div>

          {/* Right Info: Category, Brand, Title, Price, Stock */}
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="truncate text-muted-foreground font-medium">
                {product.categoryName}
                {subCat ? ` · ${subCat}` : ""}
              </span>
              <span className="font-medium text-amber-600 dark:text-amber-400 shrink-0 truncate max-w-[90px]">
                {brandName}
              </span>
            </div>

            <Link
              href={`/products/${product.slug}`}
              className="font-semibold text-foreground hover:text-amber-600 dark:hover:text-amber-400 text-[13.5px] leading-snug line-clamp-2 block transition-colors cursor-pointer"
              title={product.name}
            >
              {formatShortTitle(product.name, 12)}
            </Link>

            <div className="flex items-baseline justify-between gap-2 pt-0.5">
              <div className="flex items-baseline gap-1.5 flex-wrap">
                <span className="font-bold text-sm text-foreground tabular-nums">
                  ৳{sellingPrice.toLocaleString()}
                </span>
                {costPrice !== null && (
                  <span className="text-[11px] text-muted-foreground tabular-nums">
                    Cost ৳{costPrice.toLocaleString()}
                  </span>
                )}
              </div>

              {product.stock > 5 ? (
                <span className="inline-flex items-center text-[10.5px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md tabular-nums shrink-0">
                  {product.stock} in stock
                </span>
              ) : product.stock > 0 ? (
                <span className="inline-flex items-center text-[10.5px] font-medium text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md tabular-nums shrink-0">
                  Low: {product.stock}
                </span>
              ) : (
                <span className="inline-flex items-center text-[10.5px] font-medium text-rose-600 dark:text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-md shrink-0">
                  Sold out
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Clean Single-Row Footer: Date + Compact Actions */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/30">
          <span className="text-[11px] text-muted-foreground tabular-nums truncate">
            {formatDate(product.createdAt)}
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            <Link
              href={`/dashboard/products/${product.slug || product.id}/edit`}
              className="h-7 px-2.5 rounded-lg bg-muted/70 hover:bg-amber-500 hover:text-zinc-950 text-foreground text-xs font-medium transition-colors inline-flex items-center gap-1.5"
            >
              <Edit3 className="h-3 w-3 text-amber-600 dark:text-amber-400" />
              <span>Edit</span>
            </Link>

            <button
              type="button"
              onClick={() => onRequestDelete(product)}
              className="h-7 w-7 rounded-lg bg-rose-500/10 hover:bg-rose-500 text-rose-600 hover:text-white dark:text-rose-400 transition-colors inline-flex items-center justify-center cursor-pointer"
              aria-label="Delete product"
              title="Delete"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>

            <Link
              href={`/products/${product.slug}`}
              target="_blank"
              className="h-7 w-7 rounded-lg bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors inline-flex items-center justify-center"
              title="View on store"
              aria-label="View on store"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* 💻 DESKTOP VIEW: Compact Card Format 💻 */}
      <div className="hidden md:flex flex-col space-y-2.5">
        {/* Cover Image + Checkbox + Brand Badge */}
        <div className="relative h-36 w-full rounded-xl overflow-hidden bg-muted/30">
          <Link
            href={`/products/${product.slug}`}
            className="block h-full w-full cursor-pointer"
            title="View live product"
          >
            <ProductImageDisplay
              src={product.thumbnail}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 350px"
              fallbackIconSize={28}
            />
          </Link>

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />

          {/* Top Left: Checkbox */}
          <div className="absolute top-2.5 left-2.5 z-10">
            <button
              type="button"
              onClick={() => onToggleSelect(product.id)}
              className="p-1.5 rounded-lg bg-black/45 backdrop-blur-xs text-white/85 hover:text-amber-400 hover:bg-black/60 cursor-pointer transition-colors"
              aria-label="Select product"
            >
              {isSelected ? (
                <CheckSquare className="h-4 w-4 text-amber-400 fill-amber-400/30" />
              ) : (
                <Square className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Top Right: Brand badge */}
          <div className="absolute top-2.5 right-2.5 z-10">
            <span className="px-2 py-0.5 rounded-lg text-[10px] font-medium bg-black/60 text-white backdrop-blur-md">
              {brandName}
            </span>
          </div>

          {/* Bottom Overlay Info: Category, Subcategory and SKU */}
          <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between text-[10px] text-white/90 pointer-events-none">
            <span className="font-medium truncate max-w-[65%]">
              {product.categoryName}
              {subCat ? ` · ${subCat}` : ""}
            </span>
            <span className="font-mono opacity-80">SKU: {product.sku || "N/A"}</span>
          </div>
        </div>

        {/* Product Title - Clickable directly to /products/[slug] */}
        <div>
          <Link
            href={`/products/${product.slug}`}
            className="font-semibold text-foreground hover:text-amber-600 dark:hover:text-amber-400 text-sm leading-snug line-clamp-2 block transition-colors cursor-pointer"
            title={product.name}
          >
            {formatShortTitle(product.name, 12)}
          </Link>
        </div>

        {/* Price + Stock Row */}
        <div className="flex items-baseline justify-between gap-2 text-xs">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="font-bold text-sm text-foreground tabular-nums">
              ৳{sellingPrice.toLocaleString()}
            </span>
            {costPrice !== null && (
              <span className="text-[11px] text-muted-foreground tabular-nums">
                Cost ৳{costPrice.toLocaleString()}
              </span>
            )}
          </div>

          {product.stock <= 0 ? (
            <span className="inline-flex items-center rounded-md bg-rose-500/15 text-rose-600 dark:text-rose-400 px-2 py-0.5 text-[10.5px] font-medium tabular-nums shrink-0">
              0 units
            </span>
          ) : product.stock <= 5 ? (
            <span className="inline-flex items-center rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 px-2 py-0.5 text-[10.5px] font-medium tabular-nums shrink-0">
              {product.stock} units
            </span>
          ) : (
            <span className="inline-flex items-center rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 text-[10.5px] font-medium tabular-nums shrink-0">
              {product.stock} units
            </span>
          )}
        </div>

        {/* Desktop Compact Footer */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-border/30">
          <span className="text-[11px] text-muted-foreground tabular-nums truncate">
            {formatDate(product.createdAt)}
          </span>

          <div className="flex items-center gap-1.5 shrink-0">
            <Link
              href={`/dashboard/products/${product.slug || product.id}/edit`}
              className="h-7 px-2.5 rounded-lg bg-muted/70 hover:bg-amber-500 hover:text-zinc-950 text-foreground text-xs font-medium transition-colors inline-flex items-center gap-1.5"
            >
              <Edit3 className="h-3 w-3 text-amber-600 dark:text-amber-400" />
              <span>Edit</span>
            </Link>

            <button
              type="button"
              onClick={() => onRequestDelete(product)}
              className="h-7 w-7 rounded-lg bg-rose-500/10 hover:bg-rose-500 text-rose-600 hover:text-white dark:text-rose-400 transition-colors inline-flex items-center justify-center cursor-pointer"
              aria-label="Delete product"
              title="Delete"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>

            <Link
              href={`/products/${product.slug}`}
              target="_blank"
              className="h-7 w-7 rounded-lg bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors inline-flex items-center justify-center"
              title="View on store"
              aria-label="View on store"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
