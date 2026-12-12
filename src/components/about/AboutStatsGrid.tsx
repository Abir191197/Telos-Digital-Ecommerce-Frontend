"use client";

import React from "react";
import { m } from "framer-motion";
import { containerVariants, itemVariants } from "./aboutAnimations";
import { AnimatedStatNumber } from "./AnimatedStatNumber";

const STATS = [
  {
    target: 100,
    prefix: "",
    suffix: "%",
    formatComma: false,
    label: "Genuine Authenticity",
    detail: "Official brand seals & serial verification",
    accent: "text-amber-700 dark:text-amber-400",
  },
  {
    target: 50000,
    prefix: "",
    suffix: "+",
    formatComma: true,
    label: "Satisfied Customers",
    detail: "Tech creators, pros & enthusiasts",
    accent: "text-foreground",
  },
  {
    target: 24,
    prefix: "",
    suffix: "-48h",
    formatComma: false,
    label: "Express Courier",
    detail: "Swift Dhaka metro & 64 districts hub",
    accent: "text-emerald-700 dark:text-emerald-400",
  },
  {
    target: 7,
    prefix: "",
    suffix: " Days",
    formatComma: false,
    label: "Hassle-Free Return",
    detail: "Doorstep pickup & direct refund",
    accent: "text-blue-700 dark:text-blue-400",
  },
];

export function AboutStatsGrid() {
  return (
    <section className="border-b border-border/60 bg-muted/20 py-8 sm:py-12">
      <div className="container">
        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {STATS.map((stat) => (
            <m.div
              key={stat.label}
              variants={itemVariants}
              className="group relative flex flex-col justify-between p-5 sm:p-6 rounded-3xl bg-card storefront-card hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              <div className="relative z-10">
                <span className={`text-3xl sm:text-4xl font-black tracking-tight tabular-nums ${stat.accent}`}>
                  <AnimatedStatNumber
                    target={stat.target}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    formatComma={stat.formatComma}
                  />
                </span>
                <h2 className="text-sm sm:text-base font-bold text-foreground mt-1">
                  {stat.label}
                </h2>
                <p className="text-xs text-muted-foreground mt-1 leading-snug">
                  {stat.detail}
                </p>
              </div>
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
  );
}
