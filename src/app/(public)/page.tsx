import type { Metadata } from "next";
import {
  HeroBanner,
  QuickCategoryBar,
  FlashDealsSection,
  FeaturedProductsTabs,
  BentoShowcaseSection,
  ShopByBudgetSection,
  CategorySpotlightBanner,
  CategoryAisleSection,
  BestSellersLeaderboard,
  OfficialBrandsSection,
  SupportAndHelpstrip,
} from "@/components/home";
import { TrustGuaranteeCards } from "@/components/shared/TrustGuaranteeCards";
import { FlagshipCampaignBanner } from "@/components/home/FlagshipCampaignBanner";
import { DualOfferCampaignCards } from "@/components/home/DualOfferCampaignCards";
import { serverFetchProducts } from "@/lib/api/server-fetch";

// ── ISR: Rebuild cached HTML every 60 seconds in the background ───────────────
// Every visitor within the 60s window gets instant, pre-rendered HTML.
// After the window expires, the next request triggers a background rebuild.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Telos Cart — Next-Gen Digital & Retail E-Commerce",
  description:
    "Explore authentic electronics, curated fashion, home essentials, and digital software products with fast delivery across Bangladesh.",
};

export default async function HomePage() {
  // ── Single server-side fetch for all homepage product sections ───────────
  // This fetch runs on the Next.js server (or Vercel Edge) — NOT in the browser.
  // Result: the 5 product sections below all receive their data instantly from
  // the server-rendered HTML, eliminating skeleton loading on first visit.
  // RTK Query hooks within each component still run client-side for
  // stale-while-revalidate background updates (e.g. price/stock changes).
  const initialProducts = await serverFetchProducts({ limit: 30 });

  return (
    <div className="w-full space-y-8 sm:space-y-12">
      {/* ── Full-Width Hero Slider ── */}
      <HeroBanner autoSwipeDurationMs={2800} />

      {/* ── Center-Aligned Page Body ── */}
      <div className="container px-3 sm:px-6 pb-16 space-y-10 sm:space-y-14">
        {/* Quick Category Bar */}
        <QuickCategoryBar />

        {/* Flash Deals with Live Countdown */}
        <FlashDealsSection initialProducts={initialProducts} />

        {/* ── Official Brand Stores Marquee (Apple, Samsung, Google, Sony, etc.) ── */}
        <OfficialBrandsSection />

        {/* Curated Products Tabs (Featured / Trending / New / Top Rated) */}
        <FeaturedProductsTabs initialProducts={initialProducts} />

        {/* Dynamic Multi-Height & Multi-Weight Bento Lifestyle Showcase */}
        <BentoShowcaseSection />

        {/* ── Campaign Banner 1: Pro Workstations Flagship Launch ── */}
        <FlagshipCampaignBanner />

        {/* Shop By Budget Section (Under ৳5k, Under ৳15k, Under ৳35k, ৳35k+) */}
        <ShopByBudgetSection initialProducts={initialProducts} />

        {/* Category Spotlight Zone (Smartphones & Tablets) */}
        <CategorySpotlightBanner initialProducts={initialProducts} />

        {/* Category Aisle 1: Laptops & Computing */}
        <CategoryAisleSection
          categorySlug="laptops-macbooks"
          badge="Computing Hub"
          badgeColor="text-blue-700 dark:text-blue-400"
          title="Laptops, MacBooks & Ultrabooks"
          subtitle="Top performance laptops for creators, software developers, and professionals"
          limit={5}
        />

        {/* ── Campaign Banner 2: Dual Audio Week + Welcome Privilege Offer Cards ── */}
        <DualOfferCampaignCards />

        {/* Best Sellers Leaderboard (#1, #2, #3, #4) */}
        <BestSellersLeaderboard initialProducts={initialProducts} />

        {/* Category Aisle 2: Audio & Headphones */}
        <CategoryAisleSection
          categorySlug="audio-headphones"
          badge="Sound & Beats"
          badgeColor="text-purple-700 dark:text-purple-400"
          title="Audio, Headphones & TWS Earbuds"
          subtitle="Immerse in high-fidelity sound, noise cancelling headsets, and Bluetooth speakers"
          limit={5}
        />

        {/* ── 4 Trust & Guarantee Strip Cards (directly above Support CTA) ── */}
        <TrustGuaranteeCards />

        {/* ── Support CTA Strip: Dedicated BD Hotline & Instant Help ── */}
        <SupportAndHelpstrip />
      </div>
    </div>
  );
}

