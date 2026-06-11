"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, ArrowLeft, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/ui/logo";
import { login } from "@/lib/auth";
import { motion } from "framer-motion";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const user = login(email, password);
    if (!user) {
      setError("Invalid email or password. Try a demo account below.");
      setLoading(false);
      return;
    }
    router.push(user.role === "admin" ? "/admin" : "/reviewer");
  };

  const fillDemo = (role: "admin" | "reviewer") => {
    if (role === "admin") {
      setEmail("admin@judgified.com");
      setPassword("admin123");
    } else {
      setEmail("jessica.chen@judgified.com");
      setPassword("reviewer123");
    }
  };

  return (
    <div className="min-h-screen flex bg-cream">
      {/* Brand panel */}
      <div className="hidden lg:flex lg:w-[46%] relative grain overflow-hidden bg-navy">
        <Image
          src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1200&q=80"
          alt="Cheerleading team"
          fill
          sizes="46vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-dotgrid-light opacity-50" />

        <div className="relative z-10 flex flex-col justify-between p-12 xl:p-16 w-full">
          <Logo mark="coral" text="white" />

          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 backdrop-blur">
              <ShieldCheck className="h-3.5 w-3.5 text-coral-soft" />
              <span className="text-xs font-medium text-white/80">
                Secure portal for admins &amp; reviewers
              </span>
            </div>
            <h2 className="font-display text-4xl xl:text-5xl text-white leading-[1.05] mt-6 text-balance">
              Professional reviews, delivered with precision.
            </h2>
            <p className="mt-4 text-white/60 max-w-md leading-relaxed">
              Manage submissions, complete evaluations, and track performance —
              all in one beautifully organized workspace.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-5 max-w-md">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
              ))}
            </div>
            <p className="text-sm text-white/80 mt-3 leading-relaxed">
              “The cleanest review workflow I&apos;ve used. Assignments, scoring,
              and reports finally live in one place.”
            </p>
            <p className="text-xs text-white/50 mt-3">
              Sarah Mitchell · Platform Administrator
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 relative">
        <div className="absolute inset-0 bg-grid opacity-50 lg:hidden" />
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-md"
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-navy shadow-soft transition-all hover:border-coral/40 hover:shadow-lift"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Back to Home
          </Link>

          <div className="lg:hidden mt-6">
            <Logo />
          </div>

          <h1 className="font-display text-3xl text-navy mt-8">Welcome back</h1>
          <p className="text-sm text-muted mt-1.5">
            Sign in to access your dashboard.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <Input
              id="email"
              label="Email address"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <div className="relative">
              <Input
                id="password"
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[37px] text-muted hover:text-navy transition-colors"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-error bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5"
              >
                {error}
              </motion.p>
            )}

            <Button type="submit" className="w-full" size="lg" loading={loading}>
              Sign In
            </Button>
          </form>

          <div className="mt-8">
            <div className="flex items-center gap-3">
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs text-muted">Quick demo access</span>
              <span className="h-px flex-1 bg-border" />
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <button
                type="button"
                onClick={() => fillDemo("admin")}
                className="group rounded-xl border border-border bg-surface p-3.5 text-left transition-all hover:border-coral/40 hover:shadow-soft"
              >
                <p className="text-sm font-semibold text-navy group-hover:text-coral transition-colors">
                  Administrator
                </p>
                <p className="text-xs text-muted mt-0.5">Full platform access</p>
              </button>
              <button
                type="button"
                onClick={() => fillDemo("reviewer")}
                className="group rounded-xl border border-border bg-surface p-3.5 text-left transition-all hover:border-coral/40 hover:shadow-soft"
              >
                <p className="text-sm font-semibold text-navy group-hover:text-coral transition-colors">
                  Reviewer
                </p>
                <p className="text-xs text-muted mt-0.5">Evaluation portal</p>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
