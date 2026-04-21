"use client";

import { motion } from "framer-motion";
import { SectionTitle } from "@/components/ui/section-title";

// Mock logos using generic names since we don't have real logos yet
const PARTNERS = [
  "BOSCH", "SIEMENS", "SCHNEIDER", "TESLA", "ABB", "HUAWEI", "SUNGROW", "SMA"
];

export function ReferencesSection() {
  return (
    <section id="referanslar" className="py-24 bg-background border-t border-border">
      <div className="container mx-auto px-4 md:px-6 mb-12">
        <SectionTitle
          title="Bize Güvenen Firmalar"
          subtitle="REFERANSLARIMIZ & PARTNERLERİMİZ"
          align="center"
        />
      </div>

      <div className="relative flex overflow-x-hidden border-y border-border/50 py-10 bg-secondary/20">
        {/* Marquee Animation */}
        <div className="animate-marquee whitespace-nowrap flex items-center gap-16 md:gap-24 px-8">
          {[...PARTNERS, ...PARTNERS].map((partner, idx) => (
            <div
              key={idx}
              className="text-2xl md:text-4xl font-bold text-foreground/20 hover:text-foreground/50 transition-colors grayscale cursor-default"
            >
              {partner}
            </div>
          ))}
        </div>
        
        {/* Absolute clone for seamless loop (CSS animation requires two sets sometimes depending on implementation, but tailwind can do it with one long row or two rows) */}
        <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center gap-16 md:gap-24 px-8 py-10">
          {[...PARTNERS, ...PARTNERS].map((partner, idx) => (
            <div
              key={`clone-${idx}`}
              className="text-2xl md:text-4xl font-bold text-foreground/20 hover:text-foreground/50 transition-colors grayscale cursor-default"
            >
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
