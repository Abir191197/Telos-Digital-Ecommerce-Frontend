"use client";

import { Logo } from "@/components/common";
import { ROUTES } from "@/constants";
import { syncGuestCartToServer } from "@/lib/cart-helpers";
import { syncGuestWishlistToServer } from "@/lib/wishlist-helpers";
import {
  useAdminLoginMutation,
  useLoginMutation,
} from "@/services/api/auth/authApi";
import { useAddToCartMutation } from "@/services/api/cart/cartApi";
import { useAddToWishlistMutation } from "@/services/api/wishlist/wishlistApi";
import { mapBackendUserToCustomerUser, useAuthStore } from "@/stores";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LayoutDashboard,
  ShieldCheck,
  User,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState } from "react";
import { GoogleAuthButton } from "./GoogleAuthButton";

const DEMO_CUSTOMER = {
  identifier: "customer@teloscart.website",
  password: "Customer123!",
};

const DEMO_ADMIN = {
  email: "admin@teloscart.website",
  password: "SuperAdmin123!",
};

const setAuthCookies = (accessToken: string, role: string) => {
  document.cookie = `accessToken=${encodeURIComponent(
    accessToken,
  )}; path=/; max-age=86400; SameSite=Lax`;
  document.cookie = `authRole=${encodeURIComponent(
    role,
  )}; path=/; max-age=86400; SameSite=Lax`;
};

const getErrorMessage = (error: unknown) => {
  if (typeof error !== "object" || error === null || !("data" in error)) {
    return "Login failed. Please try again.";
  }

  const data = (error as { data?: unknown }).data;
  if (typeof data === "object" && data !== null && "message" in data) {
    const message = (data as { message?: unknown }).message;
    if (typeof message === "string") return message;
  }

  return "Login failed. Please try again.";
};

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");
  const action = searchParams.get("action");
  const productId = searchParams.get("productId");
  const quantityParam = searchParams.get("quantity");
  const variantIdParam = searchParams.get("variantId");

  const registerHref = React.useMemo(() => {
    const params = new URLSearchParams();
    if (callbackUrl) params.set("callbackUrl", callbackUrl);
    if (action) params.set("action", action);
    if (productId) params.set("productId", productId);
    if (quantityParam) params.set("quantity", quantityParam);
    if (variantIdParam) params.set("variantId", variantIdParam);
    const qs = params.toString();
    return qs ? `${ROUTES.REGISTER}?${qs}` : ROUTES.REGISTER;
  }, [callbackUrl, action, productId, quantityParam, variantIdParam]);

  const [addToCartMutation] = useAddToCartMutation();
  const [addToWishlistMutation] = useAddToWishlistMutation();

  const handlePendingAction = async () => {
    if (!productId) return;
    try {
      if (action === "add-to-cart") {
        const qty = quantityParam ? parseInt(quantityParam, 10) : 1;
        await addToCartMutation({
          productId,
          quantity: isNaN(qty) ? 1 : qty,
          variantId: variantIdParam || undefined,
        }).unwrap();
      } else if (action === "add-to-wishlist") {
        await addToWishlistMutation({ productId }).unwrap();
      }
    } catch (err) {
      console.error("Failed to execute pending action on login:", err);
    }
  };

  const setAuth = useAuthStore((state) => state.setAuth);
  const [login, { isLoading: isLoginLoading }] = useLoginMutation();
  const [adminLogin, { isLoading: isAdminLoginLoading }] =
    useAdminLoginMutation();

  const [inputVal, setInputVal] = useState(DEMO_CUSTOMER.identifier);
  const [password, setPassword] = useState(DEMO_CUSTOMER.password);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const isLoading = isLoginLoading || isAdminLoginLoading;

  const getRedirectUrl = (fallback: string) => {
    return callbackUrl && callbackUrl.startsWith("/") ? callbackUrl : fallback;
  };

  const persistSession = (
    accessToken: string,
    user: Parameters<typeof mapBackendUserToCustomerUser>[0],
  ) => {
    setAuth(mapBackendUserToCustomerUser(user), accessToken);
    setAuthCookies(accessToken, user.role);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const identifier = inputVal.trim();
    if (!identifier || !password) return;

    try {
      setErrorMessage("");
      const response = await login(
        identifier.includes("@")
          ? { email: identifier, password }
          : { phone: identifier, password },
      ).unwrap();
      persistSession(response.data.accessToken, response.data.user);
      const userRole = response.data.user.role;
      const isAdmin =
        userRole === "SUPER_ADMIN" ||
        userRole === "ADMIN" ||
        userRole === "admin";
      if (isAdmin) {
        window.location.assign(ROUTES.DASHBOARD);
      } else {
        await syncGuestCartToServer(
          response.data.user.id,
          (payload) => addToCartMutation(payload).unwrap(),
          action === "add-to-cart" && productId
            ? { productId, variantId: variantIdParam || undefined }
            : undefined,
        );
        await syncGuestWishlistToServer(
          response.data.user.id,
          (payload) => addToWishlistMutation(payload).unwrap(),
          action === "add-to-wishlist" ? productId : undefined,
        );
        await handlePendingAction();
        router.push(getRedirectUrl(ROUTES.HOME));
        router.refresh();
      }
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  };

  const handleApplyDemo = async (role: "customer" | "admin") => {
    setErrorMessage("");

    if (role === "customer") {
      setInputVal(DEMO_CUSTOMER.identifier);
      setPassword(DEMO_CUSTOMER.password);
      try {
        const response = await login(DEMO_CUSTOMER).unwrap();
        persistSession(response.data.accessToken, response.data.user);
        await syncGuestCartToServer(
          response.data.user.id,
          (payload) => addToCartMutation(payload).unwrap(),
          action === "add-to-cart" && productId
            ? { productId, variantId: variantIdParam || undefined }
            : undefined,
        );
        await syncGuestWishlistToServer(
          response.data.user.id,
          (payload) => addToWishlistMutation(payload).unwrap(),
          action === "add-to-wishlist" ? productId : undefined,
        );
        await handlePendingAction();
        router.push(getRedirectUrl(ROUTES.HOME));
        router.refresh();
      } catch (error) {
        setErrorMessage(getErrorMessage(error));
      }
    } else {
      setInputVal(DEMO_ADMIN.email);
      setPassword(DEMO_ADMIN.password);
      try {
        const response = await adminLogin(DEMO_ADMIN).unwrap();
        persistSession(response.data.accessToken, response.data.user);
        window.location.assign(ROUTES.DASHBOARD);
      } catch (error) {
        setErrorMessage(getErrorMessage(error));
      }
    }
  };

  return (
    <div className="relative w-full overflow-hidden bg-background">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-16 min-h-[calc(100dvh-9rem)] lg:min-h-[calc(100vh-8rem)] flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          {/* Left Hero Storytelling Content (Hidden on mobile/tablet to show form only) */}
          <div className="hidden lg:block lg:col-span-6 xl:col-span-6 space-y-8 text-foreground">
            {/* Logo */}
            <div>
              <Link
                href={ROUTES.HOME}
                className="inline-flex items-center gap-3 transition-opacity hover:opacity-85">
                <Logo size={40} />
              </Link>
            </div>

            {/* Editorial Heading & Subtitle */}
            <div className="space-y-4 max-w-xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span className="text-xs font-semibold tracking-wider uppercase text-amber-900 dark:text-amber-300">
                  Telos Central Access
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.12]">
                Curated electronics,{" "}
                <span className="text-amber-700 dark:text-amber-400">
                  guaranteed origin.
                </span>
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground font-normal leading-relaxed">
                Connect your account to inspect warranty certificates, live
                parcel dispatches, and priority fulfillment across Bangladesh.
              </p>
            </div>

            {/* Spec / Benefit Highlights */}
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-border/40 max-w-lg">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-muted-foreground block">
                  Distribution
                </span>
                <span className="text-xs sm:text-sm font-semibold text-foreground mt-1 block">
                  Official Importer Seal
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-muted-foreground block">
                  Logistics SLA
                </span>
                <span className="text-xs sm:text-sm font-semibold text-foreground mt-1 block">
                  Express Hub Dispatch
                </span>
              </div>
              <div className="hidden sm:block">
                <span className="text-[10px] uppercase font-mono tracking-widest text-muted-foreground block">
                  Security
                </span>
                <span className="text-xs sm:text-sm font-semibold text-foreground mt-1 block">
                  TLS 1.3 Protected
                </span>
              </div>
            </div>

            {/* Bottom Metatag */}
            <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground">
              <ShieldCheck className="w-4 h-4 text-amber-700 dark:text-amber-400" />
              <span>Certified Storefront • BD / REG-2026</span>
            </div>
          </div>

          {/* Right Hero Form: Pure Seamless Layout (No container card) */}
          <div className="lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-md space-y-6">
              {/* Header */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold tracking-widest uppercase text-amber-700 dark:text-amber-400 font-mono">
                  Authentication
                </span>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                  Sign in to your account
                </h2>
                <p className="text-xs text-muted-foreground leading-snug sm:leading-relaxed">
                  Enter your registered mobile or email to continue.
                </p>
              </div>

              {/* Minimal Demo Access Bar */}
              <div className="relative overflow-hidden rounded-2xl border border-amber-500/25 bg-card storefront-surface p-4 transition-colors">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    <span className="text-xs font-semibold text-foreground tracking-tight">
                      Instant Demo Login
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-amber-700 dark:text-amber-400 uppercase tracking-wider font-semibold">
                    1-Click Sign In
                  </span>
                </div>

                <div className="relative z-10 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleApplyDemo("customer")}
                    disabled={isLoading}
                    className="group relative flex items-center justify-between px-3 py-2 rounded-lg border border-border/80 bg-background/80 hover:bg-background hover:border-amber-500/40 text-left transition-all shadow-2xs active:scale-[0.98] cursor-pointer disabled:opacity-50">
                    <div className="flex items-center gap-2 min-w-0">
                      <User className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground shrink-0 transition-colors" />
                      <div className="truncate">
                        <p className="text-xs font-semibold text-foreground leading-none">
                          Customer
                        </p>
                        <p className="text-[10px] font-mono text-muted-foreground truncate mt-0.5">
                          customer@teloscart
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-3 h-3 text-muted-foreground/60 group-hover:text-foreground group-hover:translate-x-0.5 transition-all shrink-0 ml-1" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleApplyDemo("admin")}
                    disabled={isLoading}
                    className="group relative flex items-center justify-between px-3 py-2 rounded-lg border border-border/80 bg-background/80 hover:bg-background hover:border-amber-500/40 text-left transition-all shadow-2xs active:scale-[0.98] cursor-pointer disabled:opacity-50">
                    <div className="flex items-center gap-2 min-w-0">
                      <LayoutDashboard className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0 transition-colors" />
                      <div className="truncate">
                        <p className="text-xs font-semibold text-foreground leading-none">
                          Admin Portal
                        </p>
                        <p className="text-[10px] font-mono text-muted-foreground truncate mt-0.5">
                          admin@teloscart
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-3 h-3 text-muted-foreground/60 group-hover:text-foreground group-hover:translate-x-0.5 transition-all shrink-0 ml-1" />
                  </button>
                </div>
              </div>

              {/* Sign In Form */}
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                {errorMessage && (
                  <div className="rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive">
                    {errorMessage}
                  </div>
                )}

                <div className="space-y-1.5">
                  <label
                    htmlFor="login-identifier"
                    className="text-xs font-medium text-foreground">
                    Email or Mobile Number
                  </label>
                  <input
                    id="login-identifier"
                    type="text"
                    autoComplete="username"
                    required
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    placeholder="name@email.com or 017xxxxxxxx"
                    className="h-9 sm:h-10 w-full rounded-lg border border-border bg-card px-3.5 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all font-normal"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="login-password"
                      className="text-xs font-medium text-foreground">
                      Password
                    </label>
                    <Link
                      href={ROUTES.FORGOT_PASSWORD}
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors">
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="h-9 sm:h-10 w-full rounded-lg border border-border bg-card pl-3.5 pr-10 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all font-normal"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      tabIndex={-1}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="pt-1 sm:pt-2 space-y-2.5">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-9 sm:h-10 flex items-center justify-center gap-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs sm:text-sm font-semibold transition-colors duration-200 active:scale-[0.99] cursor-pointer disabled:opacity-50">
                    <span>{isLoading ? "Signing in..." : "Continue"}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <div className="relative flex items-center justify-center py-0.5">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-border/60" />
                    </div>
                    <span className="relative bg-background px-2 text-[10px] uppercase tracking-wider text-muted-foreground font-mono">
                      Or continue with
                    </span>
                  </div>

                  <GoogleAuthButton
                    text="continue_with"
                    onError={setErrorMessage}
                  />
                </div>
              </form>

              {/* Bottom Link */}
              <div className="pt-3 sm:pt-4 border-t border-border/50 text-center space-y-3">
                <p className="text-xs text-muted-foreground">
                  Don&apos;t have an account?{" "}
                  <Link
                    href={registerHref}
                    className="font-semibold text-amber-700 dark:text-amber-400 hover:underline">
                    Create account
                  </Link>
                </p>
                <div className="lg:hidden flex items-center justify-center gap-1.5 text-[11px] font-mono text-muted-foreground">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
                  <span>TLS 1.3 Protected • Official BD Warranty</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
