import React from "react";
import Link from "next/link";
import { ShieldCheck, Truck, RotateCcw, Headphones, ArrowUpRight } from "lucide-react";
import { ROUTES } from "@/constants";
import { cn } from "@/lib/utils";

interface TrustGuaranteeCardsProps {
  className?: string;
}

interface GuaranteeItem {
  icon: React.ComponentType<{ className?: string }>;
  metric: string;
  title: string;
  description: string;
  footnote: string;
  href: string;
}

const GUARANTEE_ITEMS: GuaranteeItem[] = [
  {
    icon: ShieldCheck,
    metric: "100% Genuine",
    title: "Official BD Warranty",
    description:
      "Authorized regional stock with verifiable IMEI/serial and brand service coverage.",
    footnote: "Sealed Box · Official Invoice",
    href: ROUTES.ABOUT,
  },
  {
    icon: Truck,
    metric: "24–48h",
    title: "Express Dispatch",
    description:
      "Same-day Dhaka dispatch before 2 PM with live SMS tracking across 64 districts.",
    footnote: "Dhaka 24h · Cash on Delivery",
    href: ROUTES.TRACKING,
  },
  {
    icon: RotateCcw,
    metric: "7 Days",
    title: "Hassle-Free Return",
    description:
      "Defective or mismatched item? Doorstep pickup arranged within 48 hours.",
    footnote: "Instant Swap · bKash / Bank Refund",
    href: ROUTES.TERMS,
  },
  {
    icon: Headphones,
    metric: "9 AM – 10 PM",
    title: "Tech Consultants",
    description:
      "Direct Dhaka specialists on phone & WhatsApp to guide buying and setup.",
    footnote: "Real Humans · WhatsApp Direct",
    href: ROUTES.CONTACT,
  },
];

export function TrustGuaranteeCards({ className }: TrustGuaranteeCardsProps) {
  return (
    <section
      aria-label="Authenticity & Service Guarantees"
      className={cn("w-full", className)}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {GUARANTEE_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.title}
              href={item.href}
              className="group flex flex-col justify-between gap-4 rounded-2xl sm:rounded-3xl bg-card border-0 storefront-card p-5 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              <div>
                {/* Top Row: High-Contrast Dark Icon Badge + Scannable Metric */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#18181b] text-amber-400 dark:bg-amber-500 dark:text-zinc-950">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 tabular-nums">
                    {item.metric}
                  </span>
                </div>

                {/* Title & Tight 1-Sentence Copy */}
                <h3 className="mt-4 text-[15px] font-bold tracking-tight text-foreground leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Clean Footer Cue + Diagonal Link Arrow */}
              <div className="pt-3 border-t border-border/50 flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold text-foreground/80 truncate">
                  {item.footnote}
                </p>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary/80 dark:bg-zinc-800/80 text-foreground">
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
