"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, CheckCircle2, Play } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream pt-32 pb-20 lg:pt-36 lg:pb-28">
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-coral/5 blur-2xl" />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-14 items-center">
          {/* Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 shadow-soft"
            >
              <span className="flex -space-x-1.5">
                {[
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&q=80",
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=64&q=80",
                  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=64&q=80",
                ].map((src) => (
                  <span
                    key={src}
                    className="h-5 w-5 rounded-full ring-2 ring-surface overflow-hidden relative"
                  >
                    <Image src={src} alt="" fill sizes="20px" className="object-cover" />
                  </span>
                ))}
              </span>
              <span className="text-xs font-medium text-muted">
                Trusted by 40+ certified judges
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease }}
              className="font-display text-5xl md:text-6xl lg:text-[4.4rem] leading-[0.98] text-navy mt-6 text-balance"
            >
              Championship feedback,{" "}
              <span className="relative inline-block text-coral">
                judged with care
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  height="10"
                  viewBox="0 0 200 10"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 7c40-5 120-5 196 0"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="text-coral/40"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12, ease }}
              className="mt-7 text-lg text-muted max-w-md leading-relaxed"
            >
              Submit your routine, and our certified reviewers deliver detailed,
              category-by-category scoresheets and professional reports — so your
              team walks onto the mat ready to win.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.19, ease }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Link href="/login">
                <Button size="lg">
                  Request a Review
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </Link>
              <a href="#how-it-works">
                <Button size="lg" variant="outline">
                  <Play className="h-4 w-4 fill-current" />
                  See How It Works
                </Button>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex items-center gap-6 text-sm text-muted"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-success" />
                48-hour turnaround
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-success" />
                USASF-certified
              </span>
            </motion.div>
          </div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
            className="relative"
          >
            <div className="absolute -top-6 -left-6 h-28 w-28 bg-dotgrid opacity-70" />
            <div className="absolute -bottom-6 -right-6 h-28 w-28 bg-dotgrid opacity-70" />

            <div className="relative grain rounded-[2rem] overflow-hidden border border-navy/10 shadow-lift">
              <Image
                src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900&q=80"
                alt="Cheerleading team performing a routine"
                width={680}
                height={760}
                priority
                className="w-full h-[460px] lg:h-[540px] object-cover"
              />
              <div className="absolute inset-0 bg-navy/15" />
            </div>

            {/* Floating score card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease }}
              className="absolute -left-5 bottom-12 w-56 rounded-2xl bg-surface border border-border shadow-lift p-4 animate-float"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-navy">Stunts &amp; Pyramids</p>
                <span className="text-xs font-bold text-coral">9.2</span>
              </div>
              <div className="mt-3 space-y-2">
                {[90, 78, 95].map((w, i) => (
                  <div key={i} className="h-1.5 rounded-full bg-cream overflow-hidden">
                    <div
                      className="h-full rounded-full bg-navy"
                      style={{ width: `${w}%` }}
                    />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Floating reviewer badge */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.62, ease }}
              className="absolute -right-4 top-10 rounded-2xl bg-navy text-white shadow-lift p-3.5 pr-5"
            >
              <div className="flex items-center gap-3">
                <span className="relative h-10 w-10 rounded-full overflow-hidden ring-2 ring-white/20">
                  <Image
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80"
                    alt=""
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </span>
                <div>
                  <p className="text-xs font-semibold">Jessica Chen</p>
                  <div className="flex items-center gap-0.5 mt-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-2.5 w-2.5 fill-gold text-gold" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
