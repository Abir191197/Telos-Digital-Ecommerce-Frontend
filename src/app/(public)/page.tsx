import type { Metadata } from "next";
import { HeroBanner } from "@/components/home/HeroBanner";
import { WelcomeVoucherRibbon } from "@/components/home/WelcomeVoucherRibbon";
import { QuickCategoryBar } from "@/components/home/QuickCategoryBar";
import { FlashDealsSection } from "@/components/home/FlashDealsSection";
import { OfficialBrandsSection } from "@/components/home/OfficialBrandsSection";
import { BentoShowcaseSection } from "@/components/home/BentoShowcaseSection";
import { FeaturedProductsTabs } from "@/components/home/FeaturedProductsTabs";
import { FlagshipCampaignBanner } from "@/components/home/FlagshipCampaignBanner";
import { BestSellersLeaderboard } from "@/components/home/BestSellersLeaderboard";
import { DualOfferCampaignCards } from "@/components/home/DualOfferCampaignCards";
import { TrustGuaranteeCards } from "@/components/shared/TrustGuaranteeCards";
import { SupportAndHelpstrip } from "@/components/home/SupportAndHelpstrip";
import {
  serverFetchCategoryTree,
  serverFetchMarqueeBrands,
  serverFetchProducts,
} from "@/lib/api/server-fetch";

// ── ISR: Rebuild cached HTML every 60 seconds in the background ───────────────
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Telos Cart — Next-Gen Digital & Retail E-Commerce",
  description:
    "Explore authentic electronics, curated fashion, home essentials, and digital software products with fast delivery across Bangladesh.",
};

export default async function HomePage() {
  const [initialProducts, initialCategories, initialMarqueeBrands] =
    await Promise.all([
      serverFetchProducts({ limit: 30 }, revalidate),
      serverFetchCategoryTree(revalidate),
      serverFetchMarqueeBrands(revalidate),
    ]);

  return (
    <div className="w-full space-y-10 sm:space-y-14">
      {/* 1. Full-Width Hero Slider */}
      <HeroBanner autoSwipeDurationMs={2800} />

      {/* Center-Aligned Single-Vendor Storefront Flow (8pt Locked) */}
      <div className="container pb-16 space-y-10 sm:space-y-14">
        {/* 2. Quick Department Navigation */}
        <QuickCategoryBar initialCategories={initialCategories} />

        {/* 3. First-Order Welcome Voucher Ticket */}
        <WelcomeVoucherRibbon />

        {/* 4. Time-Bound Urgency: Flash Deals */}
        <FlashDealsSection initialProducts={initialProducts} />

        {/* 4. Dealer Authority: Official Brand Stores */}
        <OfficialBrandsSection initialBrands={initialMarqueeBrands} />

        {/* 5. Editorial Collections Bento (Gaming, Smartphones, Wearables) */}
        <BentoShowcaseSection />

        {/* 6. Curated Products For You */}
        <FeaturedProductsTabs initialProducts={initialProducts} />

        {/* 7. Editorial Spotlight: Pro Workstations Campaign */}
        <FlagshipCampaignBanner />

        {/* 8. Social Proof: Ranked Best Sellers Leaderboard */}
        <BestSellersLeaderboard initialProducts={initialProducts} />

        {/* 9. Conversion Hook: Audio Week + WELCOME500 Voucher */}
        <DualOfferCampaignCards />

        {/* 10. Buyer Reassurance & Dhaka Hotline */}
        <TrustGuaranteeCards />
        <SupportAndHelpstrip />
      </div>
    </div>
  );
}
