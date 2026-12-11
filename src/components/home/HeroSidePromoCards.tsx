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
  cardBgClass: string;
  glowClass: string;
  badgeClass: string;
  iconBgClass: string;
  ctaHoverClass: string;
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
    cardBgClass:
      "from-[#fef0f2] to-[#fde2e6] dark:from-[#2e181d] dark:to-[#221014]",
    glowClass: "bg-rose-500/15",
    badgeClass:
      "bg-rose-500/15 text-rose-800 dark:bg-rose-400/15 dark:text-rose-200",
    iconBgClass: "from-rose-600 to-rose-700",
    ctaHoverClass: "group-hover:bg-rose-600 dark:group-hover:bg-rose-600",
  },
  {
    id: "express",
    badge: "64 Districts",
    title: "Express Delivery",
    subtitle: "Fast 24-72h door transit",
    ctaLabel: "Track Area",
    href: ROUTES.TRACKING,
    icon: Truck,
    cardBgClass:
      "from-[#eff6ff] to-[#e1effe] dark:from-[#132338] dark:to-[#0d1827]",
    glowClass: "bg-blue-500/15",
    badgeClass:
      "bg-blue-500/15 text-blue-800 dark:bg-blue-400/15 dark:text-blue-200",
    iconBgClass: "from-blue-600 to-blue-700",
    ctaHoverClass: "group-hover:bg-blue-600 dark:group-hover:bg-blue-600",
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
              className={`relative h-full w-full flex flex-col justify-between gap-4 overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br ${card.cardBgClass} p-4 sm:p-6 lg:p-5 xl:p-6 border-0 storefront-card active:scale-[0.99] group`}
            >
              {/* Subtle background glow blob on hover */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -right-6 -bottom-6 h-24 w-24 sm:h-28 sm:w-28 rounded-full ${card.glowClass} blur-xl group-hover:scale-125 transition-transform duration-500`}
              />

              {/* Top Anchor: Icon */}
              <div className="relative z-10 flex items-center justify-start">
                <div
                  className={`flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl sm:rounded-2xl bg-gradient-to-br ${card.iconBgClass} text-white shadow-sm group-hover:scale-110 transition-transform duration-300`}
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
                    <h2 className="text-sm sm:text-base lg:text-lg font-extrabold tracking-tight text-zinc-950 dark:text-zinc-100 leading-tight">
                      {card.title}
                    </h2>
                    <p className="text-[11px] sm:text-xs text-zinc-700 dark:text-zinc-300 leading-snug font-medium">
                      {card.subtitle}
                    </p>
                  </div>
                </div>

                <div>
                  <span
                    className={`inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-full bg-white dark:bg-zinc-900 px-3 sm:px-4 text-[11px] sm:text-xs font-bold text-zinc-900 dark:text-zinc-100 shadow-sm ${card.ctaHoverClass} group-hover:text-white border-0 transition-all duration-200`}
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
