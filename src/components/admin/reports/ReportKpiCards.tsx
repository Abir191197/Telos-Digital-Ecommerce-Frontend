"use client";

import React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface KpiCardItem {
  label: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  badge?: string;
  badgeColor?: string;
}

interface ReportKpiCardsProps {
  cards: KpiCardItem[];
}

export function ReportKpiCards({ cards }: ReportKpiCardsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 print:hidden">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className="admin-card rounded-2xl bg-card border-none p-3.5 sm:p-4 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                {card.label}
              </span>
              <div className="h-7 w-7 rounded-lg bg-muted/60 flex items-center justify-center text-foreground shrink-0">
                <Icon className="h-3.5 w-3.5 stroke-[2]" />
              </div>
            </div>

            <div className="mt-2">
              <div className="text-xl sm:text-2xl font-bold text-foreground tracking-tight tabular-nums">
                {card.value}
              </div>
              {card.subtitle && (
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  {card.subtitle}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
