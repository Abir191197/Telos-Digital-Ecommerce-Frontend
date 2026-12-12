"use client";

import React from "react";
import { Clock } from "lucide-react";
import { m } from "framer-motion";
import { containerVariants, itemVariants } from "./contactAnimations";

export function ContactHero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-14 sm:pt-20 sm:pb-20 border-b border-border/60">
      <div className="container">
        <m.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl mx-auto text-center space-y-4"
        >
          <m.div variants={itemVariants} className="flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1 text-xs font-bold text-amber-700 dark:text-amber-400 shadow-2xs">
              <Clock className="h-3.5 w-3.5" />
              <span>9:00 AM – 10:00 PM BST · Instant Human Help</span>
            </div>
          </m.div>

          <m.h1
            variants={itemVariants}
            className="text-3xl sm:text-5xl font-black tracking-tight text-foreground leading-[1.15]"
          >
            We&apos;re Here to Support Your{" "}
            <span className="text-amber-700 dark:text-amber-400">
              Tech Journey.
            </span>
          </m.h1>

          <m.p
            variants={itemVariants}
            className="text-sm sm:text-base text-muted-foreground leading-relaxed"
          >
            Whether you need advice selecting a laptop, urgent courier tracking, or official warranty guidance, our Dhaka-based support team is always within reach.
          </m.p>
        </m.div>
      </div>
    </section>
  );
}
