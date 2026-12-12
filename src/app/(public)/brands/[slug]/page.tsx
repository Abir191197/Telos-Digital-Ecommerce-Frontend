import type { Metadata } from "next";
import {
  serverFetchBrandBySlug,
  serverFetchBrands,
  serverFetchProducts,
} from "@/lib/api/server-fetch";
import { BrandDetailView } from "./BrandDetailView";

// ── ISR: Rebuild cached HTML every 60 seconds in the background ───────────────
export const revalidate = 60;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const brand = await serverFetchBrandBySlug(slug, revalidate);

  if (!brand) {
    return {
      title: "Brand | Telos Cart Storefront",
    };
  }

  return {
    title: `${brand.name} Official Store | Telos Cart Bangladesh`,
    description:
      brand.description ||
      brand.tagline ||
      `Shop authentic ${brand.name} products with official Bangladesh warranty at Telos Cart.`,
  };
}

export default async function BrandDetailPage({ params }: Props) {
  const { slug } = await params;

  const [initialBrand, allBrands] = await Promise.all([
    serverFetchBrandBySlug(slug, revalidate),
    serverFetchBrands({ isActive: true, limit: 12 }, revalidate),
  ]);

  const initialProducts = initialBrand?.id
    ? await serverFetchProducts({ brandId: initialBrand.id }, revalidate)
    : [];

  const initialOtherBrands = allBrands
    .filter((b) => b.slug !== slug)
    .slice(0, 6);

  return (
    <BrandDetailView
      params={params}
      initialBrand={initialBrand}
      initialProducts={initialProducts}
      initialOtherBrands={initialOtherBrands}
    />
  );
}
