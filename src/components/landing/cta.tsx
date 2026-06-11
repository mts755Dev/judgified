"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import Image from "next/image";

export function CTA() {
  return (
    <section className="py-24 bg-cream-deep">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <div className="relative grain overflow-hidden rounded-[2.5rem] bg-navy px-8 py-16 md:px-16 md:py-20">
            <div className="absolute inset-0 bg-dotgrid-light opacity-60" />
            <div className="absolute -right-10 -bottom-10 h-64 w-64 rounded-full bg-coral/10 blur-2xl" />
            <Image
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&q=80"
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-10"
            />

            <div className="relative max-w-2xl">
              <span className="eyebrow text-coral-soft">Ready when you are</span>
              <h2 className="font-display text-4xl md:text-5xl text-white mt-4 leading-[1.05] text-balance">
                Give your routine the review it deserves
              </h2>
              <p className="mt-5 text-white/65 max-w-lg leading-relaxed">
                Join hundreds of competitive cheer programs using Judgified for
                professional, actionable feedback from certified experts.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/login">
                  <Button size="lg">
                    Start Your Review
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:border-white/40"
                  >
                    Reviewer Login
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
