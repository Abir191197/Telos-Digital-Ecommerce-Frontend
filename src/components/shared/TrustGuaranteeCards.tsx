import React from "react";
import { ShieldCheck, Truck, RotateCcw, Headphones } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrustGuaranteeCardsProps {
  className?: string;
}

interface GuaranteeItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  highlights: string[];
}

const GUARANTEE_ITEMS: GuaranteeItem[] = [
  {
    icon: ShieldCheck,
    title: "100% Genuine BD Warranty",
    description:
      "Authorized regional inventory with verifiable IMEI/serial tracking, sealed retail packaging, and official brand service coverage.",
    highlights: ["Original Box & Seal", "Official Invoice", "1–2 Yr Service"],
  },
  {
    icon: Truck,
    title: "Express 24–48h Dispatch",
    description:
      "Same-day dispatch for orders placed before 2 PM with SMS tracking updates and tamper-evident transit packaging.",
    highlights: ["Dhaka: 24h", "Nationwide: 48–72h", "Cash On Delivery"],
  },
  {
    icon: RotateCcw,
    title: "7-Day Hassle-Free Return",
    description:
      "Manufacturing defect or wrong item received? Doorstep reverse pickup arranged within 48 hours without friction.",
    highlights: ["Doorstep Pickup", "Instant Replacement", "bKash / Bank Refund"],
  },
  {
    icon: Headphones,
    title: "Dedicated Tech Consultants",
    description:
      "Direct phone and WhatsApp guidance from our Dhaka specialists to help you compare models and set up your device.",
    highlights: ["Real Humans", "WhatsApp Direct", "9 AM – 10 PM"],
  },
];

export function TrustGuaranteeCards({ className }: TrustGuaranteeCardsProps) {
  return (
    <section
      aria-label="Authenticity & Service Guarantees"
      className={cn("w-full", className)}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {GUARANTEE_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-start gap-4 rounded-2xl sm:rounded-3xl bg-card/70 dark:bg-card/50 border border-border/50 shadow-[0_1px_3px_rgba(0,0,0,0.03)] p-5 sm:p-6 transition-colors hover:bg-card"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-amber-500/12 text-amber-700 dark:text-amber-400">
                <Icon className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm sm:text-base font-bold tracking-tight text-foreground leading-snug">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {item.description}
                </p>

                <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  {item.highlights.map((label, idx) => (
                    <React.Fragment key={label}>
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-border">
                          •
                        </span>
                      )}
                      <span>{label}</span>
                    </React.Fragment>
                  ))}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
