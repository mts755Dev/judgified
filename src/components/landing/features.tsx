"use client";

import { ClipboardList, Users, FileText, ShieldCheck, BarChart3, Video } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const features = [
  {
    icon: Video,
    title: "YouTube Video Reviews",
    description:
      "Share a single YouTube link — no uploads, no file limits. Reviewers open your routine instantly and scrub frame by frame.",
    span: "lg:col-span-2",
  },
  {
    icon: ClipboardList,
    title: "Custom Scoresheets",
    description:
      "Dynamic templates with numeric scores, dropdowns, and written comments tailored to each review type.",
    span: "",
  },
  {
    icon: ShieldCheck,
    title: "Certified Reviewers",
    description:
      "Every reviewer completes a rigorous certification. Only qualified experts evaluate your team.",
    span: "",
  },
  {
    icon: FileText,
    title: "Professional Reports",
    description:
      "Polished PDF and web-view reports that combine every reviewer's feedback into one clean document.",
    span: "lg:col-span-2",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 bg-cream-deep">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Why Judgified"
          title={
            <>
              Everything a program needs to{" "}
              <span className="text-coral">review with confidence</span>
            </>
          }
          description="A complete workflow from submission to report — built for cheerleading programs that take feedback seriously."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {features.map((feature, i) => (
            <Reveal
              key={feature.title}
              delay={i * 80}
              className={feature.span}
            >
              <div className="group h-full bg-surface rounded-2xl border border-border shadow-card p-7 transition-all duration-300 hover:shadow-lift hover:-translate-y-1 hover:border-coral/30">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white transition-transform duration-300 group-hover:scale-110 group-hover:bg-coral">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-lg text-navy mt-5">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mt-2">
                  {feature.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Stat band */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px mt-16 rounded-2xl overflow-hidden border border-border bg-border">
          {[
            { value: "500+", label: "Reviews Completed", icon: BarChart3 },
            { value: "40+", label: "Certified Reviewers", icon: Users },
            { value: "48h", label: "Average Turnaround", icon: Video },
            { value: "98%", label: "Coach Satisfaction", icon: ShieldCheck },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 70}>
              <div className="bg-surface px-6 py-8 text-center h-full">
                <s.icon className="h-5 w-5 text-coral mx-auto" />
                <p className="font-display text-4xl text-navy mt-3">{s.value}</p>
                <p className="text-xs text-muted mt-1">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
