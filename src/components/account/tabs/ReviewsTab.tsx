"use client";

import React, { useState } from "react";
import {
  MessageSquarePlus,
  History,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { CustomerReview } from "../accountNavData";
import { useCreateReviewMutation } from "@/services/api/reviews/reviewApi";
import { ReviewInputModal } from "./ReviewInputModal";
import { PendingReviewsList } from "./PendingReviewsList";
import { PublishedReviewsList } from "./PublishedReviewsList";

interface ReviewsTabProps {
  reviews: CustomerReview[];
  onReviewUpdate: (updatedReview: CustomerReview) => void;
}

export function ReviewsTab({ reviews, onReviewUpdate }: ReviewsTabProps) {
  const [reviewTabState, setReviewTabState] = useState<"to_review" | "history">("to_review");
  const [reviewModalItem, setReviewModalItem] = useState<CustomerReview | null>(null);
  const [ratingInput, setRatingInput] = useState<number>(5);
  const [commentInput, setCommentInput] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [createReviewMutation] = useCreateReviewMutation();

  const pendingReviewCount = reviews.filter(
    (r) => r.status === "pending_review"
  ).length;

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewModalItem) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      if (reviewModalItem.productId && !reviewModalItem.productId.startsWith("mock-")) {
        await createReviewMutation({
          productId: reviewModalItem.productId,
          rating: ratingInput,
          comment: commentInput.trim(),
        }).unwrap();
      }
    } catch (err: any) {
      console.warn("Review API notice:", err);
      if (err?.data?.message) {
        setSubmitError(err.data.message);
        setIsSubmitting(false);
        return;
      }
    }

    onReviewUpdate({
      ...reviewModalItem,
      rating: ratingInput,
      comment: commentInput,
      status: "published",
      date: "Just now",
    });

    setIsSubmitting(false);
    setReviewModalItem(null);
    setCommentInput("");
  };

  const handleStartReview = (rev: CustomerReview) => {
    setReviewModalItem(rev);
    setRatingInput(5);
    setCommentInput("");
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Unified Header Bar with 2-State Segmented Control */}
      <div className="space-y-4">
        <div className="hidden sm:block border-b border-border/50 pb-4">
          <h3 className="text-base sm:text-lg font-bold text-foreground">
            Reviews &amp; Ratings
          </h3>
          <p className="text-xs text-muted-foreground">
            Share feedback on your verified purchases and view past reviews.
          </p>
        </div>

        {/* 2 States Toggle: "To Review" and "History" */}
        <div className="sticky top-[80px] md:top-[152px] z-20 sm:static bg-background/95 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none py-1 sm:py-0 -mx-1 px-1">
          <div className="inline-flex items-center bg-card p-1 sm:p-1.5 rounded-2xl storefront-surface min-w-max">
            <button
              type="button"
              onClick={() => setReviewTabState("to_review")}
              className={cn(
                "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap touch-manipulation active:scale-[0.98]",
                reviewTabState === "to_review"
                  ? "bg-[#18181b] text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              <MessageSquarePlus className="h-3.5 w-3.5" />
              <span>To Review</span>
              {pendingReviewCount > 0 && (
                <span
                  className={cn(
                    "ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-semibold tabular-nums",
                    reviewTabState === "to_review"
                      ? "bg-white/20 text-white dark:bg-zinc-950/15 dark:text-zinc-950"
                      : "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                  )}
                >
                  {pendingReviewCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setReviewTabState("history")}
              className={cn(
                "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap touch-manipulation active:scale-[0.98]",
                reviewTabState === "history"
                  ? "bg-[#18181b] text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              <History className="h-3.5 w-3.5" />
              <span>History</span>
              <span
                className={cn(
                  "ml-1 px-1.5 py-0.5 rounded-full text-[10px] font-semibold tabular-nums",
                  reviewTabState === "history"
                    ? "bg-white/20 text-white dark:bg-zinc-950/15 dark:text-zinc-950"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {reviews.filter((r) => r.status === "published").length}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* STATE 1: TO REVIEW (Pending Reviews) */}
      {reviewTabState === "to_review" && (
        <PendingReviewsList
          reviews={reviews}
          onStartReview={handleStartReview}
        />
      )}

      {/* STATE 2: HISTORY (Published Reviews) */}
      {reviewTabState === "history" && (
        <PublishedReviewsList reviews={reviews} />
      )}

      {/* Review Input Modal */}
      <ReviewInputModal
        reviewModalItem={reviewModalItem}
        onClose={() => setReviewModalItem(null)}
        ratingInput={ratingInput}
        setRatingInput={setRatingInput}
        commentInput={commentInput}
        setCommentInput={setCommentInput}
        isSubmitting={isSubmitting}
        submitError={submitError}
        onSubmit={handleSubmitReview}
      />
    </div>
  );
}
