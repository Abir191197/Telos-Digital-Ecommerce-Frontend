"use client";

import React from "react";
import Link from "next/link";
import {
  Tag,
  Layers,
  Barcode,
  Package,
  ShieldCheck,
} from "lucide-react";
import { m, type Variants } from "framer-motion";
import { ROUTES } from "@/constants";
import type { Product } from "@/types/ecommerce.types";

interface ProductSpecificationsProps {
  product: Product;
  sectionFadeUp: Variants;
}

const CORE_SPEC_EXCLUDE =
  /^(brand|category|warranty|shipping|delivery|dispatch|availability|sku|stock)$/i;

export function ProductSpecifications({
  product,
  sectionFadeUp,
}: ProductSpecificationsProps) {
  const rawSpecs = product.specifications || {};

  // Deduplicate warranty across product.warranty and specifications["Warranty"]
  const specWarrantyEntry = Object.entries(rawSpecs).find(
    ([key, val]) => /^warranty$/i.test(key.trim()) && Boolean(val)
  );
  const resolvedWarranty =
    product.warranty?.trim() ||
    (specWarrantyEntry ? String(specWarrantyEntry[1]).trim() : "") ||
    "Official Brand Warranty";

  // Remaining unique technical specs (zero repetition with core rows or shipping)
  const extraSpecs = Object.entries(rawSpecs).filter(([key, val]) => {
    if (!val || !String(val).trim()) return false;
    return !CORE_SPEC_EXCLUDE.test(key.trim());
  });

  const brandHref = product.brandSlug
    ? ROUTES.BRAND_DETAIL(product.brandSlug)
    : ROUTES.BRANDS;

  return (
    <m.section
      variants={sectionFadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      aria-label="Product Details and Specifications"
      className="mt-14 pt-10 border-t border-border/60"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Cardless Editorial Narrative, Box Contents & Shipping/Returns (7 cols) */}
        <div className="lg:col-span-7 space-y-8 max-w-[68ch]">
          {/* 1. Product Details */}
          <div className="space-y-3">
            <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-foreground">
              Product Details
            </h2>

            <div className="prose prose-sm dark:prose-invert max-w-none text-zinc-700 dark:text-zinc-300 leading-7">
              {product.description?.includes("<") ? (
                <div
                  dangerouslySetInnerHTML={{ __html: product.description }}
                  className="space-y-3"
                />
              ) : (
                <p className="whitespace-pre-line">
                  {product.description || product.shortDescription}
                </p>
              )}
            </div>
          </div>

          {/* 2. What's in the Box */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-foreground">
              What&apos;s in the box
            </h3>
            <ul className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span aria-hidden="true" className="text-zinc-400 select-none">
                  –
                </span>
                <span>1× {product.name}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span aria-hidden="true" className="text-zinc-400 select-none">
                  –
                </span>
                <span>Original factory-sealed manufacturer retail packaging</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span aria-hidden="true" className="text-zinc-400 select-none">
                  –
                </span>
                <span>{resolvedWarranty} &amp; Telos Cart official tax invoice</span>
              </li>
            </ul>
          </div>

          {/* 3. Shipping & Returns */}
          <div className="space-y-2 pt-2 border-t border-border/40">
            <h3 className="text-base sm:text-lg font-extrabold tracking-tight text-foreground">
              Shipping &amp; returns
            </h3>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              Express 24-hour dispatch inside Dhaka and 48–72 hours nationwide across
              Bangladesh, with free delivery on orders over ৳5,000. Defective or
              mismatched items qualify for hassle-free 7-day doorstep replacement.{" "}
              <Link
                href={ROUTES.TERMS}
                className="font-semibold text-foreground underline underline-offset-4 decoration-border hover:decoration-amber-500 transition-colors"
              >
                Read shipping &amp; return policy
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Right Column: Cardless Structured Specs & Brand Anchor (5 cols) */}
        <div className="lg:col-span-5 space-y-8">
          {/* 1. Specifications / Highlights */}
          <div className="space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-foreground">
              Specifications
            </h2>

            <dl className="divide-y divide-border/40 text-sm">
              {product.brand && (
                <div className="flex items-baseline gap-4 py-2.5 first:pt-0">
                  <dt className="w-32 shrink-0 inline-flex items-center gap-2 text-zinc-500 dark:text-zinc-400 font-medium">
                    <Tag className="h-3.5 w-3.5 shrink-0" />
                    <span>Brand</span>
                  </dt>
                  <dd className="min-w-0 flex-1 font-semibold text-foreground">
                    <Link
                      href={brandHref}
                      className="hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
                    >
                      {product.brand}
                    </Link>
                  </dd>
                </div>
              )}

              {product.categoryName && (
                <div className="flex items-baseline gap-4 py-2.5">
                  <dt className="w-32 shrink-0 inline-flex items-center gap-2 text-zinc-500 dark:text-zinc-400 font-medium">
                    <Layers className="h-3.5 w-3.5 shrink-0" />
                    <span>Category</span>
                  </dt>
                  <dd className="min-w-0 flex-1 font-medium text-foreground">
                    <Link
                      href={ROUTES.CATEGORY_DETAIL(product.categorySlug)}
                      className="hover:text-amber-700 dark:hover:text-amber-400 transition-colors"
                    >
                      {product.categoryName}
                    </Link>
                  </dd>
                </div>
              )}

              {product.sku && (
                <div className="flex items-baseline gap-4 py-2.5">
                  <dt className="w-32 shrink-0 inline-flex items-center gap-2 text-zinc-500 dark:text-zinc-400 font-medium">
                    <Barcode className="h-3.5 w-3.5 shrink-0" />
                    <span>SKU</span>
                  </dt>
                  <dd className="min-w-0 flex-1 font-mono text-xs sm:text-[13px] font-medium text-foreground tabular-nums">
                    {product.sku}
                  </dd>
                </div>
              )}

              <div className="flex items-baseline gap-4 py-2.5">
                <dt className="w-32 shrink-0 inline-flex items-center gap-2 text-zinc-500 dark:text-zinc-400 font-medium">
                  <Package className="h-3.5 w-3.5 shrink-0" />
                  <span>Stock</span>
                </dt>
                <dd
                  className={
                    product.inStock && product.stock > 0
                      ? "min-w-0 flex-1 font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums"
                      : "min-w-0 flex-1 font-semibold text-rose-600 dark:text-rose-400"
                  }
                >
                  {product.inStock && product.stock > 0
                    ? `${product.stock} pieces available`
                    : "Temporarily out of stock"}
                </dd>
              </div>

              <div className="flex items-baseline gap-4 py-2.5">
                <dt className="w-32 shrink-0 inline-flex items-center gap-2 text-zinc-500 dark:text-zinc-400 font-medium">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                  <span>Warranty</span>
                </dt>
                <dd className="min-w-0 flex-1 font-medium text-foreground">
                  {resolvedWarranty}
                </dd>
              </div>

              {/* Dynamic Technical Specs (deduplicated) */}
              {extraSpecs.map(([key, val]) => (
                <div key={key} className="flex items-baseline gap-4 py-2.5">
                  <dt className="w-32 shrink-0 text-zinc-500 dark:text-zinc-400 font-medium truncate">
                    {key}
                  </dt>
                  <dd className="min-w-0 flex-1 font-medium text-foreground">
                    {String(val)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* 2. Brand Authenticity Anchor */}
          {product.brand && (
            <div className="space-y-2 pt-2 border-t border-border/40">
              <Link
                href={brandHref}
                className="inline-block text-base sm:text-lg font-extrabold tracking-tight text-foreground underline underline-offset-4 decoration-border hover:decoration-amber-500 transition-colors"
              >
                {product.brand}
              </Link>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Every {product.brand} unit on Telos Cart is sourced directly through
                authorized regional channels in sealed retail packaging, backed by
                verifiable serial numbers and official Bangladesh service coverage.
              </p>
            </div>
          )}
        </div>
      </div>
    </m.section>
  );
}
