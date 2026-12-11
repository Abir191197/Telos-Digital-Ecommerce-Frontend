"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { cn, getSafeImageSrc } from "@/lib/utils";
import { useGetProductReviewsQuery } from "@/services/api/reviews/reviewApi";
import type { Product, ProductReview } from "@/types/ecommerce.types";
import { AppImage } from "@/components/shared";
import { m, type Variants } from "framer-motion";
import {
  Check,
  ChevronDown,
  Loader2,
  MessageSquare,
  Star,
  X,
} from "lucide-react";

interface ProductReviewsSectionProps {
  product: Product;
  sectionFadeUp: Variants;
}

type ReviewSortOption = "newest" | "highest" | "lowest";

const INITIAL_REVIEWS_BATCH = 5;
const REVIEWS_BATCH_INCREMENT = 5;
const COMMENT_PREVIEW_LIMIT = 360;

function StarRating({
  rating,
  size = "md",
}: {
  rating: number;
  size?: "sm" | "md";
}) {
  const iconClass = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";

  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
      role="img"
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const fillRatio = Math.max(0, Math.min(1, rating - (star - 1)));
        const fillPercent = Math.round(fillRatio * 100);

        return (
          <span key={star} className={cn("relative inline-flex shrink-0", iconClass)}>
            <Star
              className={cn(
                iconClass,
                "fill-zinc-200 text-zinc-200 dark:fill-zinc-700 dark:text-zinc-700"
              )}
            />
            {fillPercent > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fillPercent}%` }}
              >
                <Star className={cn(iconClass, "fill-amber-500 text-amber-500")} />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export function ProductReviewsSection({
  product,
  sectionFadeUp,
}: ProductReviewsSectionProps) {
  const { data: reviewsData } = useGetProductReviewsQuery(product.id, {
    skip: !product?.id,
  });

  // Fallback to product.reviews if query hasn't loaded or product came with embedded reviews
  const reviews: ProductReview[] = useMemo(
    () => reviewsData?.data || product.reviews || [],
    [reviewsData?.data, product.reviews]
  );

  const totalReviews =
    reviewsData?.totalReviews ?? product.reviewCount ?? reviews.length;

  const averageRating = useMemo(() => {
    if (typeof reviewsData?.averageRating === "number") {
      return reviewsData.averageRating;
    }
    if (reviews.length > 0) {
      const sum = reviews.reduce((acc, rev) => acc + rev.rating, 0);
      return sum / reviews.length;
    }
    return product.rating ?? 0;
  }, [reviewsData?.averageRating, reviews, product.rating]);

  // Rating breakdown counts for the compact Rating dropdown
  const breakdown: Record<number, number> = useMemo(() => {
    if (reviewsData?.breakdown) {
      return reviewsData.breakdown;
    }
    const computed: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    for (const rev of reviews) {
      const bucket = Math.max(1, Math.min(5, Math.round(rev.rating)));
      computed[bucket] = (computed[bucket] || 0) + 1;
    }
    return computed;
  }, [reviewsData?.breakdown, reviews]);

  // Compact filter & sort state
  const [sortBy, setSortBy] = useState<ReviewSortOption>("newest");
  const [selectedStar, setSelectedStar] = useState<number | null>(null);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  // Infinite Scroll State
  const [visibleCount, setVisibleCount] = useState(INITIAL_REVIEWS_BATCH);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  const hasActiveFilters = selectedStar !== null || verifiedOnly;

  const filteredAndSortedReviews = useMemo(() => {
    const filtered = reviews.filter((rev) => {
      if (selectedStar !== null && Math.round(rev.rating) !== selectedStar) {
        return false;
      }
      if (verifiedOnly && !rev.isVerifiedPurchase) {
        return false;
      }
      return true;
    });

    const sorted = [...filtered];
    sorted.sort((a, b) => {
      if (sortBy === "highest") return b.rating - a.rating;
      if (sortBy === "lowest") return a.rating - b.rating;
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return dateB - dateA;
    });
    return sorted;
  }, [reviews, selectedStar, verifiedOnly, sortBy]);

  const handleResetFilters = () => {
    setSelectedStar(null);
    setVerifiedOnly(false);
    setVisibleCount(INITIAL_REVIEWS_BATCH);
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const hasMore = visibleCount < filteredAndSortedReviews.length;
  const visibleReviews = filteredAndSortedReviews.slice(0, visibleCount);

  useEffect(() => {
    if (!hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first?.isIntersecting && !isLoadingMore) {
          setIsLoadingMore(true);
          setTimeout(() => {
            setVisibleCount((prev) =>
              Math.min(prev + REVIEWS_BATCH_INCREMENT, filteredAndSortedReviews.length)
            );
            setIsLoadingMore(false);
          }, 350);
        }
      },
      { rootMargin: "200px" }
    );

    const el = loadMoreRef.current;
    if (el) observer.observe(el);

    return () => {
      if (el) observer.unobserve(el);
    };
  }, [hasMore, isLoadingMore, filteredAndSortedReviews.length]);

  return (
    <m.section
      id="reviews"
      variants={sectionFadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      className="scroll-mt-28 mt-14"
    >
      {/* Unified Soft Tinted Reviews Sheet (Minimal Shadow, Compact Top Layer) */}
      <div className="rounded-2xl sm:rounded-3xl bg-card/60 dark:bg-card/45 border border-border/50 shadow-[0_1px_3px_rgba(0,0,0,0.03)] px-5 sm:px-7 py-5 sm:py-6">
        {/* Compact Narrow Top Header Layer (Summary Left + Filter Pills Right) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-foreground leading-tight">
              Reviews
            </h2>

            <div className="flex items-center gap-2">
              <StarRating rating={totalReviews > 0 ? averageRating : 0} size="sm" />
              <span className="text-sm font-bold text-foreground tabular-nums">
                {totalReviews.toLocaleString()}
              </span>
              <span className="text-border" aria-hidden="true">•</span>
              <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400 tabular-nums">
                {totalReviews > 0 ? `${averageRating.toFixed(1)} out of 5` : "No ratings yet"}
              </span>
            </div>
          </div>

          {/* Compact Pill Filter Row (Sort, Rating, Verified Purchases) */}
          {reviews.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {/* Sort Pill */}
              <div className="relative inline-flex items-center">
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value as ReviewSortOption);
                    setVisibleCount(INITIAL_REVIEWS_BATCH);
                  }}
                  aria-label="Sort reviews"
                  className="appearance-none h-8 rounded-full bg-secondary/75 hover:bg-secondary dark:bg-zinc-800/80 dark:hover:bg-zinc-800 pl-3 pr-7 text-xs font-semibold text-foreground transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40"
                >
                  <option value="newest">Sort: Most Recent</option>
                  <option value="highest">Sort: Highest Rated</option>
                  <option value="lowest">Sort: Lowest Rated</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-zinc-600 dark:text-zinc-400" />
              </div>

              {/* Rating Filter Pill */}
              <div className="relative inline-flex items-center">
                <select
                  value={selectedStar ?? ""}
                  onChange={(e) => {
                    setSelectedStar(e.target.value ? Number(e.target.value) : null);
                    setVisibleCount(INITIAL_REVIEWS_BATCH);
                  }}
                  aria-label="Filter by star rating"
                  className={cn(
                    "appearance-none h-8 rounded-full pl-3 pr-7 text-xs font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40",
                    selectedStar !== null
                      ? "bg-amber-500 text-zinc-950"
                      : "bg-secondary/75 hover:bg-secondary dark:bg-zinc-800/80 dark:hover:bg-zinc-800 text-foreground"
                  )}
                >
                  <option value="">Rating: All</option>
                  {[5, 4, 3, 2, 1].map((star) => (
                    <option key={star} value={star}>
                      {star} Stars ({breakdown[star] || 0})
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className={cn(
                    "pointer-events-none absolute right-2.5 h-3.5 w-3.5",
                    selectedStar !== null
                      ? "text-zinc-950"
                      : "text-zinc-600 dark:text-zinc-400"
                  )}
                />
              </div>

              {/* Verified Purchases Toggle Pill */}
              <button
                type="button"
                onClick={() => {
                  setVerifiedOnly((prev) => !prev);
                  setVisibleCount(INITIAL_REVIEWS_BATCH);
                }}
                aria-pressed={verifiedOnly}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors cursor-pointer",
                  verifiedOnly
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                    : "bg-secondary/75 hover:bg-secondary dark:bg-zinc-800/80 dark:hover:bg-zinc-800 text-foreground"
                )}
              >
                {verifiedOnly && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                <span>Verified Purchases</span>
              </button>

              {/* Clear Filters */}
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex h-8 items-center gap-1 rounded-full px-2.5 text-xs font-bold text-amber-700 dark:text-amber-400 hover:bg-amber-500/10 transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* 1-Column Editorial Review Feed */}
        {reviews.length === 0 ? (
          <div className="border-t border-border/50 py-8 text-center space-y-2.5">
            <div className="h-10 w-10 rounded-2xl bg-amber-500/12 text-amber-700 dark:text-amber-400 flex items-center justify-center mx-auto">
              <MessageSquare className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-bold text-foreground">
              No Customer Reviews Yet
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
              Verified buyers can rate and review this product directly from their
              Account Orders tab after delivery.
            </p>
          </div>
        ) : filteredAndSortedReviews.length === 0 ? (
          <div className="border-t border-border/50 py-8 text-center space-y-2.5">
            <p className="text-sm font-bold text-foreground">
              No matching reviews found
            </p>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Try adjusting your rating or verified filter to see all customer feedback.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 rounded-full bg-secondary/80 hover:bg-secondary px-4 py-1.5 text-xs font-bold text-foreground transition-colors cursor-pointer"
            >
              Show all reviews
            </button>
          </div>
        ) : (
          <div className="border-t border-border/50 divide-y divide-border/50">
            {visibleReviews.map((rev) => {
              const authorName = rev.customer?.name || "Verified Customer";
              const avatarSrc = getSafeImageSrc(rev.customer?.avatar);
              const formattedDate = rev.createdAt
                ? new Date(rev.createdAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })
                : "Recently";

              const comment = rev.comment || "";
              const isLongComment = comment.length > COMMENT_PREVIEW_LIMIT;
              const isExpanded = Boolean(expandedIds[rev.id]);
              const displayedComment =
                isLongComment && !isExpanded
                  ? `${comment.slice(0, COMMENT_PREVIEW_LIMIT).trimEnd()}...`
                  : comment;

              return (
                <article
                  key={rev.id}
                  className="py-5 first:pt-5 last:pb-1 flex flex-col md:flex-row gap-4 md:gap-8 items-start"
                >
                  {/* Left Author & Rating Meta Column */}
                  <div className="w-full md:w-52 shrink-0 flex items-start justify-between md:flex-col gap-3 md:gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="relative h-9 w-9 shrink-0 rounded-full overflow-hidden bg-amber-500/15 text-amber-800 dark:text-amber-300 flex items-center justify-center font-bold text-xs uppercase select-none">
                        {avatarSrc ? (
                          <AppImage
                            src={avatarSrc}
                            alt={authorName}
                            fill
                            sizes="36px"
                            fallbackIconSize={14}
                            containerClassName="p-0"
                            className="object-cover"
                          />
                        ) : (
                          authorName[0]
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-foreground leading-tight truncate">
                          {authorName}
                        </p>
                        {/* Mobile-only verified tag inline under name */}
                        {rev.isVerifiedPurchase && (
                          <span className="md:hidden mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                            <Check className="h-3 w-3 stroke-[2.5] shrink-0" />
                            <span>Verified Purchase</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Stars, Date, Verified (stacked cleanly on desktop, right-aligned on mobile) */}
                    <div className="flex flex-col items-end md:items-start gap-1 shrink-0 md:pt-0.5">
                      <StarRating rating={rev.rating} size="sm" />
                      <time className="text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                        {formattedDate}
                      </time>
                      {rev.isVerifiedPurchase && (
                        <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 pt-0.5">
                          <Check className="h-3.5 w-3.5 stroke-[2.5] shrink-0" />
                          <span>Verified Purchase</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Right Review Body Column (fills remaining width evenly) */}
                  <div className="flex-1 min-w-0 space-y-1.5">
                    {rev.title && (
                      <h3 className="text-sm sm:text-[15px] font-bold text-foreground leading-snug">
                        {rev.title}
                      </h3>
                    )}

                    {comment && (
                      <div className="space-y-1.5">
                        <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-line">
                          {displayedComment}
                        </p>
                        {isLongComment && (
                          <button
                            type="button"
                            onClick={() => toggleExpand(rev.id)}
                            className="text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
                          >
                            {isExpanded ? "Show less" : "Read more"}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}

            {/* Infinite Scroll Sentinel / Loading Spinner */}
            {hasMore && (
              <div
                ref={loadMoreRef}
                className="py-5 flex flex-col items-center justify-center gap-2 text-zinc-600 dark:text-zinc-400"
              >
                <Loader2 className="h-5 w-5 animate-spin text-amber-500" />
                <span className="text-xs font-medium">
                  Loading more reviews ({visibleReviews.length} of{" "}
                  {filteredAndSortedReviews.length})...
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </m.section>
  );
}
