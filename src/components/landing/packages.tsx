"use client";

import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

const packages = [
  {
    name: "Quick Practice",
    price: "49",
    description: "Single reviewer feedback for practice and pre-comp tune-ups.",
    features: [
      "1 certified reviewer",
      "Quick feedback scoresheet",
      "Written comments",
      "48-hour turnaround",
      "PDF report",
    ],
    popular: false,
  },
  {
    name: "Full Competitive",
    price: "129",
    description: "Comprehensive dual-reviewer evaluation for competition prep.",
    features: [
      "2 certified reviewers",
      "Full All-Star scoresheet",
      "Detailed written feedback",
      "Multi-category scoring",
      "Professional PDF report",
      "Shareable web-view link",
    ],
    popular: true,
  },
  {
    name: "Premium Triple",
    price: "199",
    description: "Three-reviewer analysis with consensus for high-stakes events.",
    features: [
      "3 certified reviewers",
      "Full All-Star scoresheet",
      "Consensus summary",
      "Priority turnaround",
      "PDF + web-view report",
      "Dedicated admin support",
    ],
    popular: false,
  },
];

export function Packages() {
  return (
    <section id="packages" className="py-24 bg-cream-deep">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Review Packages"
          title={
            <>
              Choose the level that fits{" "}
              <span className="text-coral">your season</span>
            </>
          }
          description="Flexible packages designed for every stage of competition — from first practice to Worlds."
        />

        <div className="grid md:grid-cols-3 gap-5 mt-14 items-stretch">
          {packages.map((pkg, i) => (
            <Reveal key={pkg.name} delay={i * 90} className="h-full">
              <div
                className={cn(
                  "relative h-full flex flex-col rounded-2xl border p-7 transition-all duration-300",
                  pkg.popular
                    ? "bg-navy border-navy shadow-lift lg:-translate-y-3"
                    : "bg-surface border-border shadow-card hover:-translate-y-1 hover:shadow-lift"
                )}
              >
                {pkg.popular && (
                  <span className="absolute -top-3 left-7 inline-flex items-center rounded-full bg-coral px-3 py-1 text-xs font-semibold text-white shadow-soft">
                    Most Popular
                  </span>
                )}

                <h3
                  className={cn(
                    "font-semibold text-lg",
                    pkg.popular ? "text-white" : "text-navy"
                  )}
                >
                  {pkg.name}
                </h3>
                <p
                  className={cn(
                    "text-sm mt-2 leading-relaxed",
                    pkg.popular ? "text-white/60" : "text-muted"
                  )}
                >
                  {pkg.description}
                </p>

                <div className="flex items-end gap-1 mt-6">
                  <span
                    className={cn(
                      "font-display text-5xl leading-none",
                      pkg.popular ? "text-white" : "text-navy"
                    )}
                  >
                    ${pkg.price}
                  </span>
                  <span
                    className={cn(
                      "text-sm mb-1",
                      pkg.popular ? "text-white/50" : "text-muted"
                    )}
                  >
                    / review
                  </span>
                </div>

                <div
                  className={cn(
                    "h-px my-6",
                    pkg.popular ? "bg-white/10" : "bg-border"
                  )}
                />

                <ul className="space-y-3 flex-1">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={cn(
                          "mt-0.5 flex h-4 w-4 items-center justify-center rounded-full flex-shrink-0",
                          pkg.popular ? "bg-coral" : "bg-success/15"
                        )}
                      >
                        <Check
                          className={cn(
                            "h-2.5 w-2.5",
                            pkg.popular ? "text-white" : "text-success"
                          )}
                          strokeWidth={3}
                        />
                      </span>
                      <span className={pkg.popular ? "text-white/85" : "text-foreground"}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link href="/login" className="mt-7">
                  <Button
                    variant={pkg.popular ? "primary" : "outline"}
                    className="w-full"
                  >
                    Get Started
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
