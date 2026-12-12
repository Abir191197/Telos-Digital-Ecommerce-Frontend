import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogView } from "@/components/catalog";
import { serverFetchProducts } from "@/lib/api/server-fetch";

// ── ISR: Rebuild cached HTML every 60 seconds in the background ───────────────
export const revalidate = 60;

export const metadata: Metadata = {
  title: "All Products Catalog | Telos Cart - Digital Storefront",
  description:
    "Browse the entire verified catalog at Telos Cart. Smartphones, laptops, gaming rigs, audio devices, and genuine accessories with official BD warranty.",
};

export default async function ProductsPage() {
  const initialProducts = await serverFetchProducts({ limit: 100 });

  return (
    <div className="min-h-screen bg-background text-foreground pb-16">
      {/* ── Main Catalog View ── */}
      <Suspense fallback={<div className="container py-10 min-h-[400px]" />}>
        <CatalogView
          initialProducts={initialProducts}
          title="Complete Product Catalog"
          subtitle="Explore over 250+ verified authentic tech devices, smartphones, computing workstations, audio gear, and lifestyle products with official Bangladesh warranty."
        />
      </Suspense>
    </div>
  );
}
