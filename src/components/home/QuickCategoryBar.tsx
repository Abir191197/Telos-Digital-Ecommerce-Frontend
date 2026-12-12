"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { AppImage, SectionHeader } from "@/components/shared";
import { m, LazyMotion, domAnimation, type Variants } from "framer-motion";
import { ROUTES } from "@/constants";
import { useGetCategoryTreeQuery } from "@/services/api/categories/categoryApi";
import type { Category } from "@/types/ecommerce.types";
import {
  LayoutGrid,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { getCategoryIcon } from "@/components/categories/categoryConfig";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.08,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 24,
      stiffness: 280,
    },
  },
};

interface QuickCategoryBarProps {
  initialCategories?: Category[];
}

export function QuickCategoryBar({ initialCategories }: QuickCategoryBarProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const hasInitialCategories = Boolean(
    initialCategories && initialCategories.length > 0,
  );
  const { data: fetchedCategories = [], isLoading: queryLoading } =
    useGetCategoryTreeQuery(undefined, { skip: hasInitialCategories });
  const allCategories = hasInitialCategories
    ? initialCategories!
    : fetchedCategories;
  const isLoading = !hasInitialCategories && queryLoading;
  const topCategories = allCategories.slice(0, 8);

  const handleScroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = direction === "left" ? -280 : 280;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  if (isLoading) {
    return (
      <section aria-label="Quick Categories" className="w-full relative animate-pulse">
        <div className="flex items-end justify-between mb-6">
          <div className="space-y-2">
            <div className="h-3 w-20 bg-muted/60 rounded" />
            <div className="h-6 w-44 bg-muted/70 rounded-lg" />
            <div className="h-3.5 w-64 bg-muted/50 rounded" />
          </div>
          <div className="h-8 w-28 bg-muted/60 rounded-full" />
        </div>
        <div className="flex lg:grid lg:grid-cols-8 gap-4 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={`cat-skeleton-${i}`}
              className="flex-shrink-0 w-[130px] sm:w-[145px] lg:w-auto h-[160px] sm:h-[175px] rounded-3xl bg-card border border-border/40 p-4 flex flex-col items-center justify-between shadow-xs">
              <div className="h-12 w-12 rounded-2xl bg-muted/60 mt-1" />
              <div className="w-full space-y-1.5 flex flex-col items-center">
                <div className="h-3.5 w-3/4 bg-muted/70 rounded" />
                <div className="h-2.5 w-1/2 bg-muted/50 rounded" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (topCategories.length === 0) return null;

  return (
    <LazyMotion features={domAnimation}>
      <section aria-label="Quick Categories" className="w-full relative">
        {/* Section Header */}
        <SectionHeader
          eyebrow="Departments"
          eyebrowIcon={<LayoutGrid className="h-3.5 w-3.5 shrink-0" />}
          title="Shop By Category"
          subtitle="Browse handpicked gear, electronics, and lifestyle essentials"
          rightSlot={
            <div className="hidden sm:flex items-center gap-1.5 mr-1 lg:hidden">
              <button
                type="button"
                onClick={() => handleScroll("left")}
                aria-label="Scroll left"
                className="h-8 w-8 rounded-full flex items-center justify-center bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll("right")}
                aria-label="Scroll right"
                className="h-8 w-8 rounded-full flex items-center justify-center bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          }
          action={{
            href: ROUTES.CATEGORIES,
            label: "All Categories",
            mobileLabel: "View All",
          }}
        />

        {/* Categories Rail / Grid with framer-motion scroll in-view */}
        <m.div
          ref={scrollRef}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="flex lg:grid lg:grid-cols-8 gap-4 overflow-x-auto lg:overflow-visible py-2 -my-2 scrollbar-none scroll-smooth snap-x snap-mandatory"
        >
          {topCategories.map((cat) => {
            const Icon = getCategoryIcon(cat.icon);

            return (
              <m.div
                key={cat.id}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="flex-shrink-0 w-[130px] sm:w-[145px] lg:w-auto snap-start"
              >
                <Link
                  href={ROUTES.CATEGORY_DETAIL(cat.slug)}
                  className="group relative flex flex-col items-center justify-between p-4 h-[160px] sm:h-[175px] rounded-3xl bg-card text-card-foreground storefront-card overflow-hidden text-center select-none"
                >
                  {/* Icon or Image thumbnail capsule */}
                  <div className="relative z-10 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-muted/60">
                    {cat.image ? (
                      <div className="relative h-10 w-10 sm:h-11 sm:w-11 overflow-hidden rounded-xl">
                        <AppImage
                          src={cat.image}
                          alt={cat.name}
                          fill
                          sizes="44px"
                          className="object-cover"
                          fallbackIcon={<Icon className="h-6 w-6 text-amber-700 dark:text-amber-400" />}
                          containerClassName="p-0 bg-transparent"
                        />
                      </div>
                    ) : (
                      <Icon className="h-7 w-7 text-amber-700 dark:text-amber-400" />
                    )}
                  </div>

                  {/* Details */}
                  <div className="relative z-10 w-full flex flex-col items-center gap-1 mt-auto">
                    <span className="text-xs sm:text-[13px] font-bold text-foreground group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors line-clamp-1 w-full tracking-tight">
                      {cat.name}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-medium text-muted-foreground tabular-nums">
                      {cat.itemCount || 0} items
                    </span>
                  </div>
                </Link>
              </m.div>
            );
          })}
        </m.div>
      </section>
    </LazyMotion>
  );
}
