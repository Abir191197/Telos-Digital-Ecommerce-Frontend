import type { Metadata } from "next";
import {
  serverFetchCategoryTree,
  serverFetchProducts,
} from "@/lib/api/server-fetch";
import { CategoriesPageView } from "./CategoriesPageView";

// ── ISR: Rebuild cached HTML every 60 seconds in the background ───────────────
export const revalidate = 60;

export const metadata: Metadata = {
  title: "All Categories | Telos Cart - Digital Storefront",
  description:
    "Explore all product categories at Telos Cart: Smartphones, Laptops, Gaming, Wearables, Fashion, Audio, and more with genuine BD warranty.",
};

export default async function CategoriesPage() {
  const [initialCategories, initialPopularProducts] = await Promise.all([
    serverFetchCategoryTree(revalidate),
    serverFetchProducts(
      { sortBy: "createdAt", sortOrder: "desc", limit: 5 },
      revalidate,
    ),
  ]);

  return (
    <CategoriesPageView
      initialCategories={initialCategories}
      initialPopularProducts={initialPopularProducts}
    />
  );
}
