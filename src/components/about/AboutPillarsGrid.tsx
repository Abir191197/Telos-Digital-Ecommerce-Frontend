"use client";

import React from "react";
import { ShieldCheck, Truck, Headphones, RotateCcw } from "lucide-react";
import { m } from "framer-motion";
import { containerVariants, itemVariants } from "./aboutAnimations";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "100% Guaranteed Authenticity",
    tag: "Zero Counterfeits",
    description:
      "We source directly from manufacturer-authorized regional distributors. Every device carries verifiable serials, pristine retail seals, and valid distributor warranties across Bangladesh.",
  },
  {
    icon: Truck,
    title: "Nationwide Express Logistics",
    tag: "64 Districts",
    description:
      "Integrated with high-speed logistics channels with protective air-cushioned packaging. Live SMS tracking and dispatch alerts keep you in command of your order every kilometer.",
  },
  {
    icon: Headphones,
    title: "Dedicated Human Support",
    tag: "9 AM - 10 PM",
    description:
      "No automated robotic runarounds. Our bilingual customer experience team provides tailored hardware advice, compatibility checks, and instant after-sales warranty claim guidance.",
  },
  {
    icon: RotateCcw,
    title: "Transparent Return & Refund",
    tag: "Zero Friction",
    description:
      "If you experience a genuine technical fault or non-conformance within 7 days, our team arranges immediate doorstep replacement or instantaneous reversal to your bKash, Nagad, or bank card.",
  },
];

export function AboutPillarsGrid() {
  return (
    <section className="container px-4 sm:px-6 py-14 sm:py-20">
      <m.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="space-y-10"
      >
        <m.div variants={itemVariants} className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-500">
            Core Foundations
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
            Why Consumers Trust Telos Cart
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            We believe that purchasing high-end tech should be secure, transparent, and completely delightful.
          </p>
        </m.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {PILLARS.map((pillar) => {
            const IconComponent = pillar.icon;
            return (
              <m.div
                key={pillar.title}
                variants={itemVariants}
                className="group relative flex flex-col justify-between rounded-3xl bg-card border border-border/70 hover:border-amber-500/40 p-6 sm:p-7 shadow-xs transition-colors duration-200"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {pillar.tag}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-foreground tracking-tight">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </m.div>
            );
          })}
        </div>
      </m.div>
    </section>
  );
}
