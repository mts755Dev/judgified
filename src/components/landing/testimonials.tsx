"use client";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Quote, Star } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    quote:
      "The category breakdown caught transition timing issues we'd completely missed. We placed first at Regionals two weeks later.",
    name: "Coach Marisa Delgado",
    role: "Velocity Cheer Athletics",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80",
    featured: true,
  },
  {
    quote:
      "Having two certified reviewers score the same routine gave us a balanced, honest picture. The PDF report was boardroom-ready.",
    name: "Coach Trevor Banks",
    role: "Champion Spirit Gym",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80",
    featured: false,
  },
  {
    quote:
      "Turnaround was under 48 hours and the feedback was specific to our level. This is now part of our season prep every year.",
    name: "Coach Aisha Powell",
    role: "Elite All Stars",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80",
    featured: false,
  },
];

export function Testimonials() {
  return (
    <section id="voices" className="py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Coach Voices"
          title={
            <>
              Loved by programs chasing{" "}
              <span className="text-coral">the podium</span>
            </>
          }
        />

        <div className="grid md:grid-cols-3 gap-5 mt-14">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <figure
                className={`h-full flex flex-col rounded-2xl border p-7 ${
                  t.featured
                    ? "bg-navy border-navy shadow-lift text-white"
                    : "bg-surface border-border shadow-card"
                }`}
              >
                <Quote
                  className={`h-8 w-8 ${
                    t.featured ? "text-coral-soft" : "text-coral/40"
                  }`}
                  fill="currentColor"
                />
                <div className="flex gap-0.5 mt-4">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote
                  className={`mt-4 flex-1 text-[0.95rem] leading-relaxed ${
                    t.featured ? "text-white/90" : "text-foreground"
                  }`}
                >
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="relative h-10 w-10 rounded-full overflow-hidden ring-2 ring-coral/20">
                    <Image src={t.avatar} alt="" fill sizes="40px" className="object-cover" />
                  </span>
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        t.featured ? "text-white" : "text-navy"
                      }`}
                    >
                      {t.name}
                    </p>
                    <p
                      className={`text-xs ${
                        t.featured ? "text-white/55" : "text-muted"
                      }`}
                    >
                      {t.role}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
