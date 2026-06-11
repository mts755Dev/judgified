"use client";

import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  color?: "navy" | "coral" | "success" | "warning";
  delay?: number;
}

const accents = {
  navy: { icon: "bg-navy text-white", bar: "bg-navy" },
  coral: { icon: "bg-coral text-white", bar: "bg-coral" },
  success: { icon: "bg-success text-white", bar: "bg-success" },
  warning: { icon: "bg-warning text-white", bar: "bg-warning" },
};

export function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  color = "navy",
  delay = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden bg-surface rounded-2xl border border-border shadow-card p-5 transition-all duration-300 hover:shadow-lift hover:-translate-y-0.5"
    >
      <span
        className={cn(
          "absolute left-0 top-5 bottom-5 w-1 rounded-r-full",
          accents[color].bar
        )}
      />
      <div className="flex items-start justify-between pl-2">
        <div>
          <p className="text-[0.8rem] text-muted font-medium">{label}</p>
          <p className="font-display text-4xl mt-1.5 text-navy leading-none">{value}</p>
          {trend && <p className="text-xs text-muted mt-2">{trend}</p>}
        </div>
        <div
          className={cn(
            "p-2.5 rounded-xl transition-transform duration-300 group-hover:scale-110",
            accents[color].icon
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </motion.div>
  );
}
