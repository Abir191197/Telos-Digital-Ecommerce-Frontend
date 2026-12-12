import React from "react";
import { ChevronRight } from "lucide-react";

interface AccountMobileStickyHeaderProps {
  title: string;
  onBack: () => void;
}

export function AccountMobileStickyHeader({
  title,
  onBack,
}: AccountMobileStickyHeaderProps) {
  return (
    <>
      <div className="fixed top-9 md:top-[108px] left-0 right-0 z-40 bg-background/95 backdrop-blur-md border-b border-border/80 shadow-xs">
        <div className="container flex h-11 items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer active:scale-95 transition-transform shrink-0"
          >
            <ChevronRight className="h-4 w-4 rotate-180" />
            <span>Back to Account</span>
          </button>
          <span className="text-xs font-bold text-foreground truncate">
            {title}
          </span>
        </div>
      </div>
      <div className="h-11 w-full" aria-hidden="true" />
    </>
  );
}
