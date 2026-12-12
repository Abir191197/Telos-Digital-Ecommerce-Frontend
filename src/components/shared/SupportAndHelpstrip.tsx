"use client";

import React from "react";
import Link from "next/link";
import { Headphones, PhoneCall, MessageCircle, Clock } from "lucide-react";
import { ROUTES } from "@/constants";
import { LazyMotion, domAnimation, m } from "framer-motion";

export function SupportAndHelpstrip() {
  return (
    <LazyMotion features={domAnimation}>
      <section aria-label="Customer Support Hub" className="w-full">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl bg-[#18181b] border-0 storefront-surface p-6 sm:p-8 text-white"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            {/* Info Block */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0">
              {/* Desktop Icon Column */}
              <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-400">
                <Headphones className="h-6 w-6" />
              </div>

              <div className="space-y-2 min-w-0">
                {/* Clean Borderless Eyebrow + Hours Row */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-amber-400">
                    <Headphones className="h-3.5 w-3.5 sm:hidden shrink-0" />
                    <span>Always Here For You</span>
                  </span>
                  <span aria-hidden="true" className="text-zinc-600">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-zinc-400 font-medium">
                    <Clock className="h-3 w-3 text-amber-400/80 shrink-0" />
                    <span>9 AM – 10 PM</span>
                  </span>
                </div>

                <h3 className="text-base sm:text-xl font-extrabold tracking-tight text-white leading-snug">
                  Need Help Choosing The Right Product?
                </h3>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-xl">
                  Connect directly with our Dhaka-based technical support team
                  for product verification, warranty check, and order updates.
                </p>
              </div>
            </div>

            {/* Sleek Single-Row Pill Actions */}
            <div className="flex flex-nowrap items-center gap-2.5 shrink-0 w-full md:w-auto md:self-center">
              <a
                href="tel:+8801700000000"
                className="flex-1 md:flex-initial inline-flex h-9 sm:h-10 items-center justify-center gap-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 px-3.5 sm:px-5 text-xs font-bold whitespace-nowrap tabular-nums transition-colors"
              >
                <PhoneCall className="h-3.5 w-3.5 shrink-0" />
                <span>+880 1700-000000</span>
              </a>

              <Link
                href={ROUTES.CONTACT}
                className="shrink-0 inline-flex h-9 sm:h-10 items-center justify-center gap-1.5 rounded-full border border-white/12 bg-white/[0.06] hover:bg-white/[0.12] px-3.5 sm:px-4 text-xs font-semibold text-white whitespace-nowrap transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                <span>Chat / FAQ</span>
              </Link>
            </div>
          </div>
        </m.div>
      </section>
    </LazyMotion>
  );
}
