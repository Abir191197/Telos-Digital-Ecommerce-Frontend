import type { Metadata } from "next";
import {
  serverFetchCategoryBySlug,
  serverFetchCategoryTree,
  serverFetchProducts,
} from "@/lib/api/server-fetch";
import { CategoryDetailView } from "./CategoryDetailView";

// ── ISR: Rebuild cached HTML every 60 seconds in the background ───────────────
export const revalidate = 60;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await serverFetchCategoryBySlug(slug, revalidate);

  if (!category) {
    return {
      title: "Category | Telos Cart Storefront",
    };
  }

  return {
    title: `${category.name} | Telos Cart Storefront`,
    description:
      category.description ||
      `Shop genuine ${category.name} online in Bangladesh with official warranty at Telos Cart.`,
  };
}

export default async function CategoryDetailPage({ params }: Props) {
  const { slug } = await params;

  const [initialCategory, allCategories] = await Promise.all([
    serverFetchCategoryBySlug(slug, revalidate),
    serverFetchCategoryTree(revalidate),
  ]);

  const initialProducts = initialCategory?.id
    ? await serverFetchProducts({ categoryId: initialCategory.id }, revalidate)
    : [];

  const initialSisterCategories = allCategories
    .filter((c) => c.slug !== slug)
    .slice(0, 6);

  return (
    <CategoryDetailView
      params={params}
      initialCategory={initialCategory}
      initialProducts={initialProducts}
      initialSisterCategories={initialSisterCategories}
    />
  );
}
