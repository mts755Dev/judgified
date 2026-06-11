"use client";

import { Sidebar } from "./sidebar";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loading } from "@/components/ui/loading";

interface DashboardLayoutProps {
  children: React.ReactNode;
  nav: readonly { href: string; label: string; icon: string }[];
  role: "admin" | "reviewer";
}

export function DashboardLayout({ children, nav, role }: DashboardLayoutProps) {
  const { session, loaded } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loaded && (!session || session.role !== role)) {
      router.replace("/login");
    }
  }, [loaded, session, role, router]);

  if (!loaded || !session || session.role !== role) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-cream">
      <Sidebar nav={nav} role={role} />
      <main className="ml-[264px] min-h-screen relative">
        <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
        <div className="relative p-8 lg:p-10 max-w-[1400px] mx-auto">{children}</div>
      </main>
    </div>
  );
}
