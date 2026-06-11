"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { NAV_ADMIN } from "@/lib/constants";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout nav={NAV_ADMIN} role="admin">
      {children}
    </DashboardLayout>
  );
}
