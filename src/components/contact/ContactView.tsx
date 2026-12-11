"use client";

import React from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import { ContactChannelsGrid } from "./ContactChannelsGrid";
import { ContactFormHub } from "./ContactFormHub";
import { ContactFaqSection } from "./ContactFaqSection";

export function ContactView() {
  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen bg-background text-foreground pb-16 selection:bg-amber-500 selection:text-zinc-950">
        {/* Contact Channels Grid */}
        <ContactChannelsGrid />

        {/* Interactive Contact Form & Experience Hub */}
        <ContactFormHub />

        {/* Accordion FAQ Section */}
        <ContactFaqSection />
      </div>
    </LazyMotion>
  );
}
