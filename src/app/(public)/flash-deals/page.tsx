import type { Metadata } from "next";
import { FlashDealsView } from "@/components/deals/FlashDealsView";
import { serverFetchProducts } from "@/lib/api/server-fetch";

// ── ISR: Rebuild cached HTML every 60 seconds in the background ───────────────
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Flash Deals & Limited-Time Discounts | Telos Cart Bangladesh",
  description:
    "Explore exclusive flash deals on smartphones, laptops, audio gear, and accessories with official Bangladesh warranty.",
};

export default async function FlashDealsPage() {
  const initialProducts = await serverFetchProducts({
    isFlashDeal: true,
    limit: 20,
  });

  return <FlashDealsView initialProducts={initialProducts} />;
}
