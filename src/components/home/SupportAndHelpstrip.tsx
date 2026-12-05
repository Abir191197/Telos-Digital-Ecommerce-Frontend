"use client";

import React from "react";
import Link from "next/link";
import { Headphones, PhoneCall, MessageCircle, Clock, ArrowRight } from "lucide-react";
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
          className="relative overflow-hidden rounded-3xl bg-zinc-950 border border-zinc-800 p-6 sm:p-8 text-white shadow-xs"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-500 text-zinc-950">
                <Headphones className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>

              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-amber-500/15 text-amber-400 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
                    Always Here For You
                  </span>
                  <span className="flex items-center gap-1 text-xs text-zinc-400 font-medium">
                    <Clock className="h-3 w-3 text-amber-400" />
                    9 AM – 10 PM Everyday
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                  Need Help Choosing The Right Product?
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 max-w-xl">
                  Connect directly with our Dhaka-based technical support team via hotline or instant chat for product verification, warranty check, and order updates.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0 self-start md:self-center">
              <a
                href="tel:+8801700000000"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 px-5 py-3 text-xs sm:text-sm font-semibold transition-colors"
              >
                <PhoneCall className="h-4 w-4" />
                <span>+880 1700-000000</span>
              </a>

              <Link
                href={ROUTES.CONTACT}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-800/80 hover:bg-zinc-800 px-4 py-3 text-xs sm:text-sm font-semibold text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-amber-400" />
                <span>Chat / FAQ</span>
              </Link>
            </div>
          </div>
        </m.div>
      </section>
    </LazyMotion>
  );
}
