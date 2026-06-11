"use client";

import { use, useEffect, useState } from "react";
import { getStore } from "@/lib/store";
import { ReportView } from "@/components/reports/report-view";
import { PdfExport } from "@/components/reports/pdf-export";
import { Loading } from "@/components/ui/loading";
import type { AppData } from "@/lib/types";
import { Shield } from "lucide-react";
import Link from "next/link";

export default function PublicReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [data, setData] = useState<AppData | null>(null);

  useEffect(() => {
    setData(getStore());
  }, []);

  if (!data) return <Loading />;

  const submission = data.submissions.find((s) => s.id === id);
  if (!submission) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <p className="text-muted">Report not found.</p>
      </div>
    );
  }

  const assignments = data.assignments.filter((a) => a.submissionId === id);

  return (
    <div className="min-h-screen bg-cream">
      <header className="bg-navy text-white px-6 py-4 no-print">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-lg bg-coral flex items-center justify-center">
              <Shield className="h-3.5 w-3.5" />
            </div>
            <span className="font-display text-lg font-semibold">Judgified</span>
          </Link>
          <PdfExport />
        </div>
      </header>

      <div className="max-w-4xl mx-auto my-8">
        <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
          <ReportView
            submission={submission}
            assignments={assignments}
            data={data}
          />
        </div>
      </div>
    </div>
  );
}
