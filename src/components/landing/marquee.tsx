"use client";

import { Trophy, Sparkles, Users, ShieldCheck, Medal, Star } from "lucide-react";

const items = [
  { icon: Trophy, label: "Worlds Qualifiers" },
  { icon: Sparkles, label: "All-Star Elite" },
  { icon: Users, label: "40+ Certified Judges" },
  { icon: ShieldCheck, label: "USASF Aligned" },
  { icon: Medal, label: "Summit Bound" },
  { icon: Star, label: "98% Satisfaction" },
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <section className="bg-navy py-5 overflow-hidden border-y border-white/5">
      <div className="flex w-max animate-marquee">
        {row.map((item, i) => (
          <div key={i} className="flex items-center gap-2.5 px-8 shrink-0">
            <item.icon className="h-4 w-4 text-coral-soft" />
            <span className="text-sm font-medium text-white/70 whitespace-nowrap">
              {item.label}
            </span>
            <span className="ml-8 h-1 w-1 rounded-full bg-white/20" />
          </div>
        ))}
      </div>
    </section>
  );
}
