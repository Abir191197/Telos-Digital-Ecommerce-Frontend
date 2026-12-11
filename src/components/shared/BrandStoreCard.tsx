import React from "react";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { ROUTES } from "@/constants";
import { BrandLogoDisplay } from "./BrandLogoDisplay";
import type { Brand } from "@/types/ecommerce.types";

interface BrandStoreCardProps {
  brand: Brand;
}

export function BrandStoreCard({ brand }: BrandStoreCardProps) {
  const productCount = brand.itemCount ?? brand._count?.products ?? 0;
  const metaLine =
    productCount >= 2
      ? `${productCount} products`
      : brand.tagline || "Official Store";

  return (
    <Link
      href={ROUTES.BRAND_DETAIL(brand.slug)}
      className="group relative flex flex-col justify-between gap-3 p-3 sm:p-4 h-[168px] sm:h-[184px] rounded-2xl sm:rounded-3xl bg-card text-card-foreground border-0 storefront-card hover:-translate-y-1 overflow-hidden select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
    >
      {/* Recessed Logo Stage (concentric corners) */}
      <div className="flex-1 w-full rounded-xl sm:rounded-2xl bg-muted/40 dark:bg-zinc-800/50 flex items-center justify-center p-4 overflow-hidden">
        <BrandLogoDisplay
          name={brand.name}
          slug={brand.slug}
          image={brand.image}
          className="h-9 sm:h-11 max-w-[112px] sm:max-w-[128px] object-contain"
        />
      </div>

      {/* Bottom Info & Diagonal Arrow Circle (arrow-only hover) */}
      <div className="w-full flex items-center justify-between gap-2 shrink-0 px-0.5 text-left">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <span className="text-sm font-extrabold text-foreground line-clamp-1 tracking-tight leading-snug">
              {brand.name}
            </span>
            {brand.isFeaturedMarquee && (
              <BadgeCheck
                aria-label="Featured partner"
                className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400"
              />
            )}
          </div>
          <span className="block text-[11px] sm:text-xs font-medium text-zinc-600 dark:text-zinc-400 line-clamp-1 leading-snug tabular-nums">
            {metaLine}
          </span>
        </div>

        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary/80 dark:bg-zinc-800 text-foreground"
        >
          <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.4] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
