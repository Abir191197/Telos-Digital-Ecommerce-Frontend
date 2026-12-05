"use client";

import React from "react";
import { Phone, Mail, MapPin, MessageSquare, ArrowUpRight } from "lucide-react";
import { m } from "framer-motion";
import { containerVariants, itemVariants } from "./contactAnimations";

const CONTACT_CHANNELS = [
  {
    icon: Phone,
    title: "Customer Hotline",
    badge: "Official Support",
    value: "+880 1700-000000",
    desc: "Speak directly with verified Bangladeshi hardware specialists.",
    timing: "Daily: 9:00 AM – 10:00 PM BST",
    actionText: "Call Hotline",
    actionHref: "tel:+8801700000000",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Live Desk",
    badge: "Instant ~5m",
    value: "WhatsApp Chat",
    desc: "Send invoice photos, product verification queries, or delivery inquiries.",
    timing: "Available 7 Days a Week",
    actionText: "Open WhatsApp",
    actionHref: "https://wa.me/8801700000000",
  },
  {
    icon: Mail,
    title: "Official Email",
    badge: "24h SLA",
    value: "support@teloscart.com",
    desc: "For corporate inquiries, warranty claim escalations, and bulk tenders.",
    timing: "support@teloscart.com",
    actionText: "Send Mail",
    actionHref: "mailto:support@teloscart.com",
  },
  {
    icon: MapPin,
    title: "Corporate Experience Center",
    badge: "Gulshan-2, Dhaka",
    value: "Dhaka Flagship Hub",
    desc: "Level 6, Navana Tower, Gulshan Circle 2, Dhaka 1212, Bangladesh.",
    timing: "Open Sat – Thu: 10 AM – 8 PM",
    actionText: "Google Maps View",
    actionHref: "https://maps.google.com/?q=Gulshan-2+Dhaka",
  },
];

export function ContactChannelsGrid() {
  return (
    <section className="container px-4 sm:px-6 py-10 sm:py-14">
      <m.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
      >
        {CONTACT_CHANNELS.map((channel) => {
          const Icon = channel.icon;
          return (
            <m.div
              key={channel.title}
              variants={itemVariants}
              className="group relative flex flex-col justify-between p-6 rounded-3xl bg-card border border-border/70 hover:border-amber-500/40 shadow-xs transition-colors duration-200"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 group-hover:bg-amber-500 group-hover:text-zinc-950 transition-colors duration-200">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-muted px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {channel.badge}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-sm font-semibold text-muted-foreground">
                    {channel.title}
                  </h2>
                  <div className="text-base sm:text-lg font-bold text-foreground tracking-tight">
                    {channel.value}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {channel.desc}
                  </p>
                  <div className="text-[11px] font-medium text-amber-500 pt-1">
                    {channel.timing}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border/50 mt-4">
                <a
                  href={channel.actionHref}
                  target={channel.actionHref.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 w-full rounded-2xl bg-secondary/80 hover:bg-amber-500 hover:text-zinc-950 px-4 py-2.5 text-xs font-semibold text-foreground transition-colors duration-200 group/btn"
                >
                  <span>{channel.actionText}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>
              </div>
            </m.div>
          );
        })}
      </m.div>
    </section>
  );
}
