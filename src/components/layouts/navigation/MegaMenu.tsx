"use client";

import React, { useRef, useEffect } from "react";
import Link from "next/link";
import {
  ChevronDown,
  LayoutGrid,
  Home as HomeIcon,
  Flame,
  Tag,
  Headphones,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/constants";
import { useGetCategoryTreeQuery } from "@/services/api/categories/categoryApi";
import { useGetProductsQuery } from "@/services/api/products/productApi";
import {
  QUICK_CATEGORIES,
  MegaMenuCategoryList,
  MegaMenuCategoryDetails,
  MegaMenuFeatureCards,
} from "./mega-menu";

// Re-export constants for external consumers
export * from "./mega-menu";

interface MegaMenuProps {
  pathname: string;
}

export function MegaMenu({ pathname }: MegaMenuProps) {
  const { data: categories = [], isLoading: catsLoading } = useGetCategoryTreeQuery();
  const [categoriesOpen, setCategoriesOpen] = React.useState(false);
  const [activeCategorySlug, setActiveCategorySlug] = React.useState<string>("");
  const categoriesRef = useRef<HTMLDivElement>(null);

  // Set initial active slug once categories load
  useEffect(() => {
    if (categories.length > 0 && !activeCategorySlug) {
      const quickSlug = QUICK_CATEGORIES[0]?.slug;
      const match = categories.find((c) => c.slug === quickSlug);
      setActiveCategorySlug(match?.slug || categories[0].slug);
    }
  }, [categories, activeCategorySlug]);

  useEffect(() => {
    if (!categoriesOpen) return;

    function handleClickOutside(e: MouseEvent) {
      if (
        categoriesRef.current &&
        !categoriesRef.current.contains(e.target as Node)
      ) {
        setCategoriesOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setCategoriesOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [categoriesOpen]);

  const activeCategory = React.useMemo(() => {
    return (
      categories.find((c) => c.slug === activeCategorySlug) || categories[0]
    );
  }, [categories, activeCategorySlug]);

  // Fetch products for active category only when menu is open; use currentData so
  // hovering another category never flashes stale items from the previous category
  const { currentData: productsResponse, isFetching: productsFetching } =
    useGetProductsQuery(
      { categoryId: activeCategory?.id, limit: 6 },
      { skip: !categoriesOpen || !activeCategory?.id },
    );
  const activeCategoryProducts = productsResponse?.data || [];
  const isProductsLoading = productsFetching && !productsResponse;

  return (
    <div className="hidden md:block border-t border-border/60 bg-muted/20">
      <div className="container flex h-12 items-center justify-between gap-4">
        {/* Categories & Quick Highlights Container */}
        <div
          ref={categoriesRef}
          className="relative flex items-center gap-1 sm:gap-2"
        >
          {/* Home Navigation */}
          <Link
            href={ROUTES.HOME}
            className={cn(
              "flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all hover:bg-muted/60",
              pathname === ROUTES.HOME
                ? "font-bold text-amber-700 dark:text-amber-400 bg-muted/40"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <HomeIcon
              className={cn(
                "h-4 w-4 shrink-0 stroke-[2.2]",
                pathname === ROUTES.HOME
                  ? "text-amber-700 dark:text-amber-400"
                  : "text-muted-foreground"
              )}
            />
            <span>Home</span>
          </Link>

          {/* Categories Button */}
          <button
            type="button"
            onClick={() => setCategoriesOpen((prev) => !prev)}
            aria-expanded={categoriesOpen}
            className={cn(
              "flex items-center gap-2 rounded-xl bg-transparent hover:bg-muted/60 text-foreground px-3.5 py-2 text-sm font-semibold active:scale-98 focus-visible:outline-none cursor-pointer transition-colors",
              categoriesOpen && "bg-muted/80 text-amber-700 dark:text-amber-400"
            )}
          >
            <LayoutGrid
              className={cn(
                "h-4 w-4 shrink-0 stroke-[2.2] transition-colors",
                categoriesOpen
                  ? "text-amber-700 dark:text-amber-400"
                  : "text-muted-foreground"
              )}
            />
            <span>Categories</span>
            <ChevronDown
              className={cn(
                "h-4 w-4 shrink-0 transition-transform duration-200 stroke-[2.2] text-muted-foreground",
                categoriesOpen && "rotate-180 text-amber-700 dark:text-amber-400"
              )}
            />
          </button>

          {/* Flash Deals — directly beside Categories button */}
          <Link
            href={ROUTES.FLASH_DEALS}
            onClick={() => setCategoriesOpen(false)}
            className={cn(
              "flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors group",
              pathname === ROUTES.FLASH_DEALS
                ? "bg-amber-500/12 text-amber-700 dark:text-amber-400 border border-amber-500/30"
                : "text-amber-700 dark:text-amber-400 hover:bg-amber-500/10"
            )}
          >
            <Flame className="h-4 w-4 shrink-0 fill-amber-700 text-amber-700 dark:fill-amber-400 dark:text-amber-400 animate-flame" />
            <span>Flash Deals</span>
            <span className="rounded-full bg-amber-500 text-zinc-950 font-bold px-2 py-0.5 text-[10px] uppercase tracking-wider">
              Live
            </span>
          </Link>

          {/* Brands Navigation */}
          <Link
            href={ROUTES.BRANDS}
            onClick={() => setCategoriesOpen(false)}
            className={cn(
              "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-all hover:bg-muted/60",
              pathname.startsWith(ROUTES.BRANDS)
                ? "font-bold text-amber-700 dark:text-amber-400 bg-muted/40"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Tag
              className={cn(
                "h-4 w-4 shrink-0 stroke-[2.2]",
                pathname.startsWith(ROUTES.BRANDS)
                  ? "text-amber-700 dark:text-amber-400"
                  : "text-muted-foreground"
              )}
            />
            <span>Brands</span>
          </Link>

          {/* Quick Categories with Icons */}
          <div className="hidden lg:flex items-center gap-1.5">
            {QUICK_CATEGORIES.map((cat) => {
              const isCatActive = pathname === cat.href;
              const CatIcon = cat.icon;
              return (
                <Link
                  key={cat.label}
                  href={cat.href}
                  onClick={() => setCategoriesOpen(false)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-all",
                    isCatActive
                      ? "bg-amber-500/15 text-amber-700 dark:text-amber-400 font-semibold"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                  )}
                >
                  <CatIcon
                    className={cn(
                      "h-4 w-4 shrink-0 stroke-[2.2]",
                      isCatActive
                        ? "text-amber-700 dark:text-amber-400"
                        : "text-muted-foreground/80"
                    )}
                  />
                  <span>{cat.label}</span>
                  {cat.badge && (
                    <span
                      className={cn(
                        "rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-tight",
                        cat.badge === "Hot"
                          ? "bg-red-500/10 text-red-700 dark:text-red-400"
                          : "bg-amber-500/10 text-amber-700 dark:text-amber-400"
                      )}
                    >
                      {cat.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* ── Rich Expanded Categories Mega Menu ── */}
          {categoriesOpen && !catsLoading && categories.length > 0 && (
            <div className="absolute left-0 top-full pt-2 z-50 w-[min(96vw,1200px)] animate-fade-in">
              <div className="overflow-hidden rounded-3xl border border-border/80 bg-card text-card-foreground shadow-2xl transition-all">
                <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-border/70">
                  {/* Left Column: Categories List (3 cols) */}
                  <MegaMenuCategoryList
                    categories={categories}
                    activeCategorySlug={activeCategorySlug}
                    onSelectCategory={setActiveCategorySlug}
                    onClose={() => setCategoriesOpen(false)}
                  />

                  {/* Middle Column: Active Category Products Grid (6 cols) */}
                  <MegaMenuCategoryDetails
                    activeCategory={activeCategory}
                    activeCategoryProducts={activeCategoryProducts}
                    isLoading={isProductsLoading}
                    onClose={() => setCategoriesOpen(false)}
                  />

                  {/* Right Column: Storefront Spotlight & Quick Links (3 cols) */}
                  <MegaMenuFeatureCards
                    categoryCount={categories.length}
                    onClose={() => setCategoriesOpen(false)}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: 24/7 Live Customer Support Pill */}
        <div className="hidden sm:flex items-center">
          <Link
            href={ROUTES.CONTACT}
            className="group flex items-center gap-2 py-1 text-xs font-semibold text-foreground transition-all"
          >
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400 shrink-0" />
            <Headphones className="h-3.5 w-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
            <span className="text-muted-foreground group-hover:text-foreground transition-colors">
              Need Help?
            </span>
            <span className="font-semibold text-amber-700 dark:text-amber-400 group-hover:underline">
              24/7 Support
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
