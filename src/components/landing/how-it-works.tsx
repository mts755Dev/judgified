"use client";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import Image from "next/image";
import { Upload, UserCheck, ClipboardCheck, FileCheck2 } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Submit Your Routine",
    description:
      "Your coach purchases a package and provides a YouTube link with team details and division info.",
  },
  {
    icon: UserCheck,
    title: "Expert Assignment",
    description:
      "Certified reviewers are matched by specialty, availability, and workload capacity.",
  },
  {
    icon: ClipboardCheck,
    title: "Detailed Evaluation",
    description:
      "Reviewers complete custom scoresheets with numeric ratings and written feedback.",
  },
  {
    icon: FileCheck2,
    title: "Receive Your Report",
    description:
      "A professional report is generated — available as a PDF download or shareable web view.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading
              eyebrow="The Process"
              title={
                <>
                  Four steps from routine to{" "}
                  <span className="text-coral">refined report</span>
                </>
              }
              align="left"
            />

            <div className="mt-10 space-y-2">
              {steps.map((item, i) => (
                <Reveal key={item.title} delay={i * 90}>
                  <div className="group flex gap-5 rounded-2xl p-4 transition-colors hover:bg-surface">
                    <div className="relative flex-shrink-0">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white transition-colors group-hover:bg-coral">
                        <item.icon className="h-5 w-5" />
                      </div>
                      {i < steps.length - 1 && (
                        <span className="absolute left-1/2 top-12 h-[calc(100%-0.5rem)] w-px -translate-x-1/2 bg-border" />
                      )}
                    </div>
                    <div className="pb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm text-coral">
                          0{i + 1}
                        </span>
                        <h3 className="font-semibold text-navy">{item.title}</h3>
                      </div>
                      <p className="text-sm text-muted mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={120}>
            <div className="relative">
              <div className="absolute -top-5 -right-5 h-24 w-24 bg-dotgrid opacity-70" />
              <div className="relative grain rounded-[2rem] overflow-hidden border border-navy/10 shadow-lift">
                <Image
                  src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=820&q=80"
                  alt="Coach reviewing a routine"
                  width={640}
                  height={620}
                  className="w-full h-[560px] object-cover"
                />
                <div className="absolute inset-0 bg-navy/10" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-navy text-white p-5 rounded-2xl shadow-lift max-w-[230px]">
                <p className="font-display text-4xl text-coral-soft">98%</p>
                <p className="text-xs text-white/65 mt-1 leading-relaxed">
                  of coaches rate our review quality as excellent
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
