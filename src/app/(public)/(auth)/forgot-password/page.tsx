"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { ROUTES } from "@/constants";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 500);
  };

  return (
    <div className="container flex min-h-[calc(100dvh-9rem)] md:min-h-[calc(100vh-14rem)] items-center justify-center py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="rounded-3xl border-none bg-card p-6 sm:p-8 text-card-foreground storefront-surface relative overflow-hidden">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="h-14 w-14 rounded-2xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-8 w-8 stroke-[2.2]" />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                  Reset Link Dispatched!
                </h2>
                <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                  We sent instructions to{" "}
                  <strong className="text-foreground">{email}</strong>. Check your inbox and spam folder.
                </p>
              </div>

              <div className="pt-3 space-y-2">
                <Link
                  href={ROUTES.LOGIN}
                  className="w-full h-10 inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Return to Sign In</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-4 cursor-pointer"
                >
                  Try another email
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="space-y-2 text-center mb-6">
                <div className="h-12 w-12 rounded-2xl bg-amber-500/10 text-amber-700 dark:text-amber-400 flex items-center justify-center mx-auto mb-2">
                  <Mail className="h-6 w-6" />
                </div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                  Forgot your password?
                </h1>
                <p className="text-xs text-muted-foreground">
                  Enter your email address and we will send you a password reset link.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="forgot-email"
                    className="text-xs font-medium text-foreground"
                  >
                    Registered Email
                  </label>
                  <input
                    id="forgot-email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="e.g. customer@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3.5 text-xs sm:text-sm font-normal text-foreground focus:border-amber-500 focus:ring-1 focus:ring-amber-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || !email}
                  className="w-full h-10 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs sm:text-sm font-semibold disabled:opacity-40 transition-colors cursor-pointer"
                >
                  {isSubmitting ? "Sending Link..." : "Send Reset Link"}
                </button>
              </form>

              <div className="mt-6 text-center text-xs text-muted-foreground">
                <Link
                  href={ROUTES.LOGIN}
                  className="inline-flex items-center gap-1 font-bold text-amber-700 dark:text-amber-400 hover:underline"
                >
                  <ArrowLeft className="h-3 w-3" />
                  <span>Back to Sign In</span>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
