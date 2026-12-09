import type { Metadata } from "next";
import { WishlistView } from "@/components/wishlist";

export const metadata: Metadata = {
  title: "My Wishlist & Saved Products | Telos Cart BD",
  description:
    "View your saved favorite smartphones, laptops, audio gear, and accessories with live warranty status.",
};

export default function WishlistPage() {
  return (
    <div className="min-h-screen bg-background text-foreground pb-16">
      {/* ── Wishlist Main Hub ── */}
      <WishlistView />
    </div>
  );
}
