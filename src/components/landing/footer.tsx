import Link from "next/link";
import { Logo } from "@/components/ui/logo";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "Features", href: "#features" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Packages", href: "#packages" },
    ],
  },
  {
    title: "Access",
    links: [
      { label: "Admin Sign In", href: "/login" },
      { label: "Reviewer Portal", href: "/login" },
      { label: "Request a Review", href: "/login" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Coach Voices", href: "#voices" },
      { label: "Certification", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-navy-dark pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10">
          <div className="max-w-xs">
            <Logo mark="coral" text="white" />
            <p className="text-sm text-white/45 mt-4 leading-relaxed">
              Professional cheer routine reviews from certified judges —
              detailed scoresheets, written feedback, and polished reports.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                {col.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Judgified. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Crafted for competitive cheerleading programs.
          </p>
        </div>
      </div>
    </footer>
  );
}
