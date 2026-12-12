import type { Metadata } from "next";
import {
  serverFetchBrands,
  serverFetchProducts,
} from "@/lib/api/server-fetch";
import { BrandsPageView } from "./BrandsPageView";

// ── ISR: Rebuild cached HTML every 60 seconds in the background ───────────────
export const revalidate = 60;

export const metadata: Metadata = {
  title: "All Brands | Telos Cart - Official Brand Stores",
  description:
    "Shop from authorized brand stores at Telos Cart: Apple, Samsung, Google, Sony, OnePlus, Xiaomi, Asus, Anker and more with genuine BD warranty.",
};

export default async function BrandsPage() {
  const initialBrands = await serverFetchBrands({ isActive: true, limit: 100 });

  const appleBrand =
    initialBrands.find((b) => b.slug === "apple") || initialBrands[0];
  const samsungBrand =
    initialBrands.find((b) => b.slug === "samsung") || initialBrands[1];
  const xiaomiBrand =
    initialBrands.find((b) => b.slug === "xiaomi") || initialBrands[2];

  const [apple, samsung, xiaomi] = await Promise.all([
    appleBrand?.id
      ? serverFetchProducts({ brandId: appleBrand.id, limit: 12 })
      : Promise.resolve([]),
    samsungBrand?.id
      ? serverFetchProducts({ brandId: samsungBrand.id, limit: 12 })
      : Promise.resolve([]),
    xiaomiBrand?.id
      ? serverFetchProducts({ brandId: xiaomiBrand.id, limit: 12 })
      : Promise.resolve([]),
  ]);

  return (
    <BrandsPageView
      initialBrands={initialBrands}
      initialFeaturedProducts={{ apple, samsung, xiaomi }}
    />
  );
}
