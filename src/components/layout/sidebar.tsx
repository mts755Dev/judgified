"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Video,
  Users,
  ClipboardList,
  BarChart3,
  ClipboardCheck,
  History,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Logo } from "@/components/ui/logo";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Video,
  Users,
  ClipboardList,
  BarChart3,
  ClipboardCheck,
  History,
};

interface NavItem {
  href: string;
  label: string;
  icon: string;
}

interface SidebarProps {
  nav: readonly NavItem[];
  role: "admin" | "reviewer";
}

export function Sidebar({ nav, role }: SidebarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <aside className="fixed left-0 top-0 h-full w-[264px] bg-navy text-white flex flex-col z-40">
      <div className="px-5 py-5">
        <Link href="/">
          <Logo mark="coral" text="white" />
        </Link>
        <p className="text-[10px] text-white/40 uppercase tracking-[0.18em] mt-2.5 pl-0.5">
          {role} Workspace
        </p>
      </div>

      <div className="px-3 mt-2">
        <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-white/30 mb-2">
          Menu
        </p>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {nav.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive =
            item.href === `/${role}`
              ? pathname === item.href
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-white/10 text-white"
                  : "text-white/55 hover:text-white hover:bg-white/[0.06]"
              )}
            >
              {isActive && (
                <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-coral" />
              )}
              {Icon && (
                <Icon
                  className={cn(
                    "h-[18px] w-[18px] transition-colors",
                    isActive ? "text-coral-soft" : "text-white/45 group-hover:text-white"
                  )}
                />
              )}
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-coral flex items-center justify-center text-xs font-semibold flex-shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{user?.name}</p>
              <p className="text-[11px] text-white/45 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={() => {
              logout();
              window.location.href = "/login";
            }}
            className="mt-3 flex items-center justify-center gap-2 w-full px-3 py-2 rounded-lg text-xs font-medium text-white/60 bg-white/[0.04] hover:text-white hover:bg-white/10 transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
