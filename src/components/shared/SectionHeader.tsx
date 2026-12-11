import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SectionActionLinkProps {
  href: string;
  label: string;
  mobileLabel?: string;
  className?: string;
}

export function SectionActionLink({
  href,
  label,
  mobileLabel,
  className,
}: SectionActionLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex h-8 sm:h-9 items-center gap-2 rounded-full border-0 bg-secondary/80 dark:bg-zinc-800/80 pl-3 sm:pl-3.5 pr-1 text-xs font-bold text-foreground whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500",
        className
      )}
    >
      {mobileLabel ? (
        <>
          <span className="sm:hidden">{mobileLabel}</span>
          <span className="hidden sm:inline">{label}</span>
        </>
      ) : (
        <span>{label}</span>
      )}
      <span className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-full bg-amber-500 text-zinc-950">
        <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}

export interface SectionHeaderProps {
  eyebrow?: string;
  eyebrowIcon?: React.ReactNode;
  eyebrowClassName?: string;
  title: string;
  subtitle?: string;
  action?: SectionActionLinkProps;
  rightSlot?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  eyebrowIcon,
  eyebrowClassName,
  title,
  subtitle,
  action,
  rightSlot,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-end justify-between gap-3 sm:gap-4 mb-6",
        className
      )}
    >
      <div className="min-w-0 flex-1">
        {eyebrow && (
          <div className="mb-1 flex items-center">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider leading-none text-amber-700 dark:text-amber-400",
                eyebrowClassName
              )}
            >
              {eyebrowIcon}
              <span>{eyebrow}</span>
            </span>
          </div>
        )}
        <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-foreground leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-snug line-clamp-2 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>

      {(rightSlot || action) && (
        <div className="flex items-center gap-2 shrink-0">
          {rightSlot}
          {action && <SectionActionLink {...action} />}
        </div>
      )}
    </div>
  );
}
