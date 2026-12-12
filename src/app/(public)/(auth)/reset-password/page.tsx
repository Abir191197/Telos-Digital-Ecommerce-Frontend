"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, CheckCircle2, Eye, EyeOff, ShieldCheck, ArrowRight } from "lucide-react";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/utils";

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Password strength calculation
  const calculateStrength = (pwd: string) => {
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    return score;
  };

  const strength = calculateStrength(password);

  const getStrengthLabel = () => {
    if (!password) return "";
    if (strength <= 1) return "Weak";
    if (strength === 2) return "Moderate";
    if (strength === 3) return "Strong";
    return "Very Strong";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword || strength < 2) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 600);
  };

  return (
    <div className="container flex min-h-[calc(100vh-14rem)] items-center justify-center py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="rounded-3xl border-none bg-card p-6 sm:p-8 text-card-foreground storefront-surface relative overflow-hidden">
          {isSuccess ? (
            <div className="text-center py-6 space-y-4">
              <div className="h-14 w-14 rounded-2xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-8 w-8 stroke-[2.2]" />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Password Reset Complete!
                </h2>
                <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                  Your password has been successfully updated. You can now sign in with your new credentials.
                </p>
              </div>

              <div className="pt-3">
                <Link
                  href={ROUTES.LOGIN}
                  className="w-full h-10 inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Go to Login</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-2 text-center mb-6">
                <div className="h-12 w-12 rounded-2xl bg-amber-500/10 text-amber-700 dark:text-amber-400 flex items-center justify-center mx-auto mb-2">
                  <Lock className="h-6 w-6" />
                </div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                  Set New Password
                </h1>
                <p className="text-xs text-muted-foreground">
                  Secure your Telos Cart account with a strong combination.
                </p>
                {token && (
                  <span className="inline-block mt-1 font-mono text-[10px] text-muted-foreground bg-muted/60 px-2.5 py-0.5 rounded-md">
                    Token: {token.slice(0, 16)}...
                  </span>
                )}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* New Password */}
                <div>
                  <label
                    htmlFor="reset-password"
                    className="text-xs font-medium text-foreground"
                  >
                    New Password
                  </label>
                  <div className="relative mt-1.5">
                    <input
                      id="reset-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      required
                      placeholder="Minimum 8 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="h-10 w-full rounded-lg border border-border bg-background px-3.5 pr-10 text-xs sm:text-sm font-normal text-foreground focus:border-amber-500 focus:ring-1 focus:ring-amber-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {/* Password Strength Meter */}
                  {password && (
                    <div className="mt-2 space-y-1">
                      <div className="flex items-center justify-between text-[10px] font-bold">
                        <span className="text-muted-foreground">Strength:</span>
                        <span
                          className={cn(
                            strength <= 1
                              ? "text-red-700 dark:text-red-400"
                              : strength === 2
                              ? "text-amber-700 dark:text-amber-400"
                              : "text-emerald-700 dark:text-emerald-400"
                          )}
                        >
                          {getStrengthLabel()}
                        </span>
                      </div>
                      <div className="grid grid-cols-4 gap-1 h-1.5">
                        {[1, 2, 3, 4].map((step) => (
                          <div
                            key={step}
                            className={cn(
                              "rounded-full transition-colors",
                              step <= strength
                                ? strength <= 1
                                  ? "bg-red-600"
                                  : strength === 2
                                  ? "bg-amber-500"
                                  : "bg-emerald-600"
                                : "bg-muted"
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label
                    htmlFor="reset-confirm-password"
                    className="text-xs font-medium text-foreground"
                  >
                    Confirm Password
                  </label>
                  <input
                    id="reset-confirm-password"
                    type="password"
                    autoComplete="new-password"
                    required
                    placeholder="Repeat new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={cn(
                      "mt-1.5 h-10 w-full rounded-lg border bg-background px-3.5 text-xs sm:text-sm font-normal text-foreground focus:outline-none focus:ring-1",
                      confirmPassword && confirmPassword !== password
                        ? "border-red-500 focus:ring-red-500"
                        : "border-border focus:border-amber-500 focus:ring-amber-500"
                    )}
                  />
                  {confirmPassword && confirmPassword !== password && (
                    <p className="mt-1 text-[11px] font-semibold text-red-700 dark:text-red-400">
                      Passwords do not match.
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={
                    isSubmitting ||
                    !password ||
                    password !== confirmPassword ||
                    strength < 2
                  }
                  className="w-full mt-2 h-10 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs sm:text-sm font-semibold disabled:opacity-40 transition-colors cursor-pointer"
                >
                  {isSubmitting ? "Resetting Password..." : "Update Password"}
                </button>
              </form>

              <div className="mt-6 text-center text-xs text-muted-foreground">
                Remember your password?{" "}
                <Link
                  href={ROUTES.LOGIN}
                  className="font-bold text-amber-700 dark:text-amber-400 hover:underline"
                >
                  Sign In
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
