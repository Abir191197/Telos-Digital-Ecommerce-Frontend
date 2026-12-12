import React from "react";
import Link from "next/link";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "@/components/common";

interface DrawerEmptyProps {
  onCloseCart: () => void;
}

export function DrawerEmpty({ onCloseCart }: DrawerEmptyProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center py-12 space-y-4">
      <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
        <ShoppingBag className="h-9 w-9" />
      </div>
      <div className="space-y-1.5 max-w-xs">
        <h3 className="text-base font-bold text-foreground">
          Your shopping bag is empty
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Discover genuine smartphones, laptops, audio gear, and gadgets with
          official warranties.
        </p>
      </div>
      <div className="pt-2 flex flex-col gap-2 w-full max-w-xs">
        <Button
          type="button"
          variant="amber"
          size="default"
          onClick={onCloseCart}
          asChild
        >
          <Link href="/products">
            <span>Explore Products</span>
            <ArrowRight className="h-4 w-4 ml-1.5" />
          </Link>
        </Button>
        <Link
          href="/wishlist"
          onClick={onCloseCart}
          className="text-xs font-semibold text-muted-foreground hover:text-amber-700 dark:hover:text-amber-400 py-1 transition-colors"
        >
          Check Saved Items in Wishlist →
        </Link>
      </div>
    </div>
  );
}
