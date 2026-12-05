"use client";

import React from "react";
import { AppImage } from "@/components/shared";
import { Award, Edit3 } from "lucide-react";
import type { CustomerUser } from "@/stores";

interface OverviewProfileCardProps {
  user: CustomerUser;
  onEditProfile: () => void;
}

export function OverviewProfileCard({ user, onEditProfile }: OverviewProfileCardProps) {
  return (
    <div className="order-1 rounded-2xl border border-border/70 bg-gradient-to-r from-card via-card to-amber-500/[0.04] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
      <div className="flex items-center gap-4">
        <div className="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 rounded-2xl overflow-hidden border border-border bg-muted/40">
          <AppImage
            src={user.avatar}
            alt={user.name}
            fill
            className="object-cover"
            fallbackIcon={
              <span className="font-bold text-lg text-foreground">
                {user.name.charAt(0).toUpperCase()}
              </span>
            }
          />
        </div>

        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg sm:text-xl font-bold text-foreground tracking-tight truncate">
              {user.name}
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 border border-amber-500/25 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
              <Award className="h-3 w-3 text-amber-600 dark:text-amber-400" />
              <span>Telos Member</span>
            </span>
          </div>
          <p className="text-xs text-muted-foreground truncate">
            {user.email} • {user.phone}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
        <button
          type="button"
          onClick={onEditProfile}
          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background hover:bg-muted/60 text-foreground px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
        >
          <Edit3 className="h-3.5 w-3.5 text-muted-foreground" />
          <span>Edit Profile</span>
        </button>
      </div>
    </div>
  );
}
