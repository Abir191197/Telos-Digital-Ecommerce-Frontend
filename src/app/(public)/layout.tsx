// ── Public Website Layout ──────────────────────────────
import { Header } from "@/components/layouts/Header";
import { Footer } from "@/components/layouts/Footer";
import { MobileBottomNav } from "@/components/layouts/MobileBottomNav";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { BackToTopButton } from "@/components/shared/BackToTopButton";
import { FloatingCartButton } from "@/components/shared/FloatingCartButton";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <MobileBottomNav />
      <CartDrawer />
      <FloatingCartButton />
      <BackToTopButton />
    </div>
  );
}
