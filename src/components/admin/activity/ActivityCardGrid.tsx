"use client";

import React from "react";
import { ActivityLog } from "@/types/activity.types";
import { ActivitySeverityBadge, ActivityCategoryPill } from "./ActivityBadges";
import { Clock, Globe, Laptop, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActivityCardGridProps {
  logs: ActivityLog[];
}

export function ActivityCardGrid({ logs }: ActivityCardGridProps) {
  if (logs.length === 0) {
    return (
      <div className="p-12 text-center text-muted-foreground text-xs rounded-2xl bg-card border-none admin-surface">
        No audit events match the selected criteria.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {logs.map((log) => {
        const date = new Date(log.timestamp);
        const dateStr = date.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        });
        const timeStr = date.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        });

        return (
          <div
            key={log.id}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-card border-none p-4 admin-card space-y-3"
          >
            {/* Top row: Category + Severity */}
            <div className="flex items-center justify-between gap-2">
              <ActivityCategoryPill category={log.category} />
              <ActivitySeverityBadge severity={log.severity} />
            </div>

            {/* Event Name & Description */}
            <div className="space-y-1 flex-1">
              <h4 className="text-sm font-bold text-foreground group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                {log.action}
              </h4>
              {log.entity && (
                <p className="text-xs font-medium text-amber-600 dark:text-amber-400 font-mono">
                  {log.entity}
                </p>
              )}
              <p className="text-xs text-muted-foreground leading-relaxed">
                {log.details}
              </p>
            </div>

            {/* Middle: Actor info */}
            <div className="p-2.5 rounded-xl bg-muted/35 flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold flex items-center justify-center shrink-0 text-xs">
                {log.actor.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-foreground truncate">
                  {log.actor.name}
                </p>
                <p className="text-[10.5px] text-muted-foreground truncate">
                  {log.actor.email}
                </p>
              </div>
            </div>

            {/* Bottom Row: Time + Origin */}
            <div className="pt-2.5 border-t border-border/40 flex items-center justify-between text-[11px] text-muted-foreground">
              <div className="flex items-center gap-1.5 tabular-nums">
                <Clock className="h-3.5 w-3.5 text-muted-foreground/70" />
                <span className="font-medium text-foreground">{dateStr}</span>
                <span className="text-[10.5px]">({timeStr})</span>
              </div>

              <div className="flex items-center gap-1 font-mono text-[10px] text-foreground font-semibold">
                <Globe className="h-3 w-3 text-muted-foreground" />
                <span>{log.ipAddress}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
