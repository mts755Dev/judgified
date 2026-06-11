"use client";

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { NAV_REVIEWER } from "@/lib/constants";

export default function ReviewerLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout nav={NAV_REVIEWER} role="reviewer">
      {children}
    </DashboardLayout>
  );
}
