"use client";

import React from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import { AboutOperationsMetrics } from "./AboutOperationsMetrics";
import { AboutAuthorizedBrands } from "./AboutAuthorizedBrands";
import { AboutInspectionPipeline } from "./AboutInspectionPipeline";
import { AboutCorporateGovernance } from "./AboutCorporateGovernance";
import { AboutCorporateCta } from "./AboutCorporateCta";

export function AboutView() {
  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen bg-background text-foreground pb-20 selection:bg-amber-500 selection:text-zinc-950">
        {/* Concrete Operational Metrics */}
        <AboutOperationsMetrics />

        {/* Tier-1 Direct Brand Partnerships Registry */}
        <AboutAuthorizedBrands />

        {/* 5-Stage Authenticity & QA Protocol */}
        <AboutInspectionPipeline />

        {/* Consumer Charter & Corporate B2B Solutions */}
        <AboutCorporateGovernance />

        {/* Corporate Inquiry & Physical Office Contact */}
        <AboutCorporateCta />
      </div>
    </LazyMotion>
  );
}

