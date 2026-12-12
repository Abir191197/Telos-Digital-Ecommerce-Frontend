"use client";

import React from "react";
import { Lock, Edit3, CheckCircle2, X, Check } from "lucide-react";

interface ProfilePasswordCardProps {
  showPasswordForm: boolean;
  setShowPasswordForm: (val: boolean) => void;
  passwordSaved: boolean;
  passwordError: string | null;
  currentPassword: string;
  setCurrentPassword: (val: string) => void;
  newPassword: string;
  setNewPassword: (val: string) => void;
  confirmPassword: string;
  setConfirmPassword: (val: string) => void;
  isChangingPassword: boolean;
  onSubmit: (e: React.FormEvent) => void;
  onCancel: () => void;
}

export function ProfilePasswordCard({
  showPasswordForm,
  setShowPasswordForm,
  passwordSaved,
  passwordError,
  currentPassword,
  setCurrentPassword,
  newPassword,
  setNewPassword,
  confirmPassword,
  setConfirmPassword,
  isChangingPassword,
  onSubmit,
  onCancel,
}: ProfilePasswordCardProps) {
  return (
    <div className="rounded-2xl bg-card p-4 sm:p-6 storefront-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-foreground">
            <Lock className="h-4.5 w-4.5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-foreground">Password</h3>
            <p className="text-xs text-muted-foreground">Change your account password</p>
          </div>
        </div>
        {!showPasswordForm && (
          <button
            type="button"
            onClick={() => setShowPasswordForm(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background hover:bg-muted/60 text-foreground px-4 py-2 text-xs font-semibold transition-colors cursor-pointer"
          >
            <Edit3 className="h-3.5 w-3.5 text-muted-foreground" />
            <span>Change Password</span>
          </button>
        )}
      </div>

      {passwordSaved && (
        <div className="mb-4 flex items-center gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400 animate-in fade-in">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>Password changed successfully!</span>
        </div>
      )}

      {passwordError && (
        <div className="mb-4 flex items-center gap-2 rounded-xl bg-red-500/15 border border-red-500/40 p-3 text-xs font-bold text-red-700 dark:text-red-400 animate-in fade-in">
          <X className="h-4 w-4 shrink-0" />
          <span>{passwordError}</span>
        </div>
      )}

      {showPasswordForm && (
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
              <span>Current Password</span>
            </label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
              className="h-10 sm:h-11 w-full rounded-xl border border-border bg-background px-3 sm:px-4 text-sm font-semibold text-foreground focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
              <span>New Password</span>
            </label>
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password (min 6 characters)"
              className="h-10 sm:h-11 w-full rounded-xl border border-border bg-background px-3 sm:px-4 text-sm font-semibold text-foreground focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400" />
              <span>Confirm New Password</span>
            </label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm new password"
              className="h-10 sm:h-11 w-full rounded-xl border border-border bg-background px-3 sm:px-4 text-sm font-semibold text-foreground focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 focus:outline-none"
            />
          </div>

          <div className="flex flex-nowrap items-center sm:justify-end gap-3 pt-4 border-t border-border/60">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 sm:flex-initial rounded-xl border border-border/80 px-4 py-2 text-xs font-bold text-muted-foreground hover:bg-muted hover:text-foreground transition-all cursor-pointer text-center whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isChangingPassword}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 px-4 py-2 text-xs font-semibold transition-colors cursor-pointer active:scale-[0.98] text-center whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isChangingPassword ? (
                <>
                  <div className="h-4 w-4 border-2 border-zinc-950/30 border-t-zinc-950 rounded-full animate-spin" />
                  <span>Changing...</span>
                </>
              ) : (
                <>
                  <Check className="h-4 w-4" />
                  <span>Change Password</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
