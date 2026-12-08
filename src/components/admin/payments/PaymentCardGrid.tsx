"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink, Copy, Check, Eye } from "lucide-react";
import type { AdminPaymentTransaction } from "@/stores";
import { PaymentMethodBadge, PaymentStatusBadge } from "./PaymentBadges";

interface PaymentCardGridProps {
  transactions: AdminPaymentTransaction[];
  copiedId: string | null;
  onCopy: (text: string, id: string) => void;
  onSelectTxn: (txn: AdminPaymentTransaction) => void;
  onVerify: (id: string, status: "verified" | "rejected") => void;
}

/**
 * Desktop card grid view for payment transactions.
 */
export function PaymentCardGrid({
  transactions,
  copiedId,
  onCopy,
  onSelectTxn,
  onVerify,
}: PaymentCardGridProps) {
  if (transactions.length === 0) {
    return (
      <div className="hidden md:block p-12 text-center text-muted-foreground text-xs rounded-2xl bg-card border-none admin-surface">
        No payment transaction logs match the selected filter.
      </div>
    );
  }

  return (
    <div className="hidden md:grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {transactions.map((txn) => (
        <div
          key={txn.id}
          className="rounded-2xl bg-card border-none admin-card p-4 flex flex-col justify-between gap-3"
        >
          <div className="space-y-3">
            {/* Top row: Order # + Date + Status */}
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono font-bold text-foreground text-sm">
                    #{txn.orderNumber}
                  </span>
                  <Link
                    href={`/dashboard/orders?search=${txn.orderNumber}`}
                    className="text-muted-foreground hover:text-amber-500 transition-colors"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5 tabular-nums">
                  {new Date(txn.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
              <PaymentStatusBadge status={txn.status} />
            </div>

            {/* Customer + Amount */}
            <div className="flex items-center justify-between gap-2 py-2.5 border-y border-border/40 text-xs">
              <div className="min-w-0">
                <p className="font-semibold text-foreground truncate">
                  {txn.customerName}
                </p>
                <p className="font-mono text-[11px] text-muted-foreground">
                  {txn.customerPhone}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-bold text-sm text-foreground tabular-nums">
                  ৳{txn.amount.toLocaleString()}
                </p>
                <div className="mt-0.5">
                  <PaymentMethodBadge method={txn.method} />
                </div>
              </div>
            </div>

            {/* TrxID pill */}
            {txn.trxId && (
              <div className="flex items-center justify-between bg-muted/40 px-3 py-2 rounded-xl text-[11px]">
                <span className="text-muted-foreground font-medium">TrxID</span>
                <div className="flex items-center gap-1.5 font-mono font-bold text-amber-600 dark:text-amber-400">
                  <span className="truncate max-w-[160px]">{txn.trxId}</span>
                  <button
                    type="button"
                    onClick={() => onCopy(txn.trxId!, txn.id)}
                    aria-label="Copy TrxID"
                    className="p-1 text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    {copiedId === txn.id ? (
                      <Check className="h-3 w-3 text-emerald-500" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => onSelectTxn(txn)}
              className="px-3 py-1.5 rounded-xl bg-muted/60 text-foreground font-semibold text-xs inline-flex items-center gap-1.5 hover:bg-muted transition-colors cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Inspect</span>
            </button>

            {txn.status === "pending_verification" && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onVerify(txn.id, "verified")}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs cursor-pointer transition-colors"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => onVerify(txn.id, "rejected")}
                  className="px-3 py-1.5 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 font-semibold text-xs cursor-pointer transition-colors"
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
