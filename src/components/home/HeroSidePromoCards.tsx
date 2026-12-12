import Link from "next/link";
import { ArrowRight, Banknote, Truck, type LucideIcon } from "lucide-react";
import { ROUTES } from "@/constants";

interface PromoCardConfig {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  href: string;
  icon: LucideIcon;
  cardClass: string;
  badgeClass: string;
  iconBgClass: string;
  titleClass: string;
  subtitleClass: string;
  ctaClass: string;
}

const PROMO_CARDS: PromoCardConfig[] = [
  {
    id: "cod",
    badge: "COD Eligible",
    title: "Cash on Delivery",
    subtitle: "Inspect first, pay at door",
    ctaLabel: "Order Now",
    href: ROUTES.PRODUCTS,
    icon: Banknote,
    cardClass: "bg-[#18181b] text-white border border-white/10",
    badgeClass: "bg-amber-500/15 text-amber-400",
    iconBgClass: "bg-amber-500 text-zinc-950",
    titleClass: "text-white",
    subtitleClass: "text-zinc-300",
    ctaClass:
      "bg-amber-500 group-hover:bg-amber-400 text-zinc-950",
  },
  {
    id: "express",
    badge: "64 Districts",
    title: "Express Delivery",
    subtitle: "Fast 24–72h door transit",
    ctaLabel: "Track Area",
    href: ROUTES.TRACKING,
    icon: Truck,
    cardClass: "bg-card text-foreground border-0 storefront-card",
    badgeClass: "bg-amber-500/12 text-amber-700 dark:text-amber-400",
    iconBgClass: "bg-[#18181b] text-amber-400 dark:bg-zinc-800",
    titleClass: "text-foreground",
    subtitleClass: "text-muted-foreground",
    ctaClass:
      "bg-[#18181b] text-white dark:bg-zinc-100 dark:text-zinc-950 group-hover:bg-amber-500 group-hover:text-zinc-950",
  },
];

export function HeroSidePromoCards() {
  return (
    <div className="w-full lg:w-[232px] grid grid-cols-2 lg:flex lg:flex-col gap-4 shrink-0">
      {PROMO_CARDS.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.id} className="h-full lg:flex-1 min-h-0">
            <Link
              href={card.href}
              className={`relative h-full w-full flex flex-col justify-between gap-4 overflow-hidden rounded-2xl sm:rounded-3xl ${card.cardClass} p-4 sm:p-6 lg:p-5 xl:p-6 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] group`}
            >
              {/* Top Anchor: Icon */}
              <div className="relative z-10 flex items-center justify-start">
                <div
                  className={`flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl sm:rounded-2xl ${card.iconBgClass} shadow-xs group-hover:scale-105 transition-transform duration-300`}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2.2]" />
                </div>
              </div>

              {/* Grounded Lower Stack: Badge + Title/Subtitle + CTA */}
              <div className="relative z-10 mt-auto space-y-3 sm:space-y-4">
                <div className="flex flex-col items-start gap-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-full ${card.badgeClass} text-[10px] font-bold uppercase tracking-wider leading-none`}
                  >
                    {card.badge}
                  </span>

                  <div className="space-y-1">
                    <h2 className={`text-sm sm:text-base lg:text-lg font-extrabold tracking-tight ${card.titleClass} leading-tight`}>
                      {card.title}
                    </h2>
                    <p className={`text-[11px] sm:text-xs ${card.subtitleClass} leading-snug font-medium`}>
                      {card.subtitle}
                    </p>
                  </div>
                </div>

                <div>
                  <span
                    className={`inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-full ${card.ctaClass} px-3 sm:px-4 text-[11px] sm:text-xs font-bold shadow-xs transition-colors duration-200`}
                  >
                    <span>{card.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 stroke-[2.5] transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
