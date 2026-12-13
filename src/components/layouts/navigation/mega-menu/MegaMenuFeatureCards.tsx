import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Flame,
  LayoutGrid,
  Package,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { ROUTES } from "@/constants";

interface MegaMenuFeatureCardsProps {
  categoryCount: number;
  onClose: () => void;
}

export function MegaMenuFeatureCards({
  categoryCount,
  onClose,
}: MegaMenuFeatureCardsProps) {
  return (
    <div className="md:col-span-3 p-4 flex flex-col gap-3 bg-card">
      {/* Primary Editorial Graphite Spotlight — Warm Smoked Amber/Zinc Gradient */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#24201b] via-[#18181b] to-[#111114] text-white p-5 ring-1 ring-inset ring-white/10">
        {/* Subtle Static Smoked Amber/Zinc Ambient Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 85% 65% at 95% 5%, rgba(245, 158, 11, 0.22), transparent 62%), radial-gradient(ellipse 75% 60% at 5% 95%, rgba(161, 161, 170, 0.14), transparent 58%)",
          }}
        />

        <div className="relative z-10 flex flex-col gap-3.5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
              <Package className="h-3.5 w-3.5 shrink-0" />
              <span>Official Storefront</span>
            </div>

            <h4 className="text-lg font-bold leading-tight tracking-tight text-white">
              Explore Full Catalog
            </h4>
            <p className="text-xs leading-relaxed text-zinc-400">
              Filter 250+ genuine items by brand, budget, and live stock status.
            </p>
          </div>

          <ul className="rounded-xl bg-black/30 border border-white/[0.07] px-3 py-2.5 space-y-1.5 text-xs text-zinc-300">
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              <span>Verified Official Warranty</span>
            </li>
            <li className="flex items-center gap-2">
              <Truck className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              <span>64-District Express Delivery</span>
            </li>
          </ul>

          <div className="space-y-2 pt-0.5">
            <Link
              href={ROUTES.PRODUCTS}
              onClick={onClose}
              className="group flex h-9 w-full items-center justify-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 px-4 text-xs font-bold transition-colors active:scale-98 whitespace-nowrap"
            >
              <span>Browse Catalog</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>

            <Link
              href={ROUTES.CATEGORIES}
              onClick={onClose}
              className="group flex h-9 w-full items-center justify-center gap-2 rounded-full bg-white/[0.07] hover:bg-white/[0.13] border border-white/12 text-white px-4 text-xs font-semibold transition-colors active:scale-98 whitespace-nowrap"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              <span className="tabular-nums">All {categoryCount} Categories</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Access Links — Compact Natural-Height Rows */}
      <div className="flex flex-col gap-2.5">
        <Link
          href={ROUTES.FLASH_DEALS}
          onClick={onClose}
          className="group flex items-center justify-between gap-3 rounded-2xl bg-secondary/70 hover:bg-secondary px-3.5 py-3 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-card text-amber-700 dark:text-amber-400 storefront-surface">
              <Flame className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-foreground truncate">
                Flash Deals
              </div>
              <div className="text-xs text-muted-foreground truncate">
                Limited-time live offers
              </div>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
        </Link>

        <Link
          href={ROUTES.BRANDS}
          onClick={onClose}
          className="group flex items-center justify-between gap-3 rounded-2xl bg-secondary/70 hover:bg-secondary px-3.5 py-3 transition-colors"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-card text-foreground storefront-surface">
              <Award className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-foreground truncate">
                Official Brands
              </div>
              <div className="text-xs text-muted-foreground truncate">
                Apple, Samsung, Sony &amp; more
              </div>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 transition-all" />
        </Link>
      </div>
    </div>
  );
}
