"use client";

import { use } from "react";
import { useStore } from "@/hooks/useStore";
import { Loading } from "@/components/ui/loading";
import { ReportView } from "@/components/reports/report-view";
import { PdfExport } from "@/components/reports/pdf-export";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function AdminReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data, loaded } = useStore();

  if (!loaded || !data) return <Loading />;

  const submission = data.submissions.find((s) => s.id === id);
  if (!submission) {
    return <p className="text-muted text-center py-16">Submission not found.</p>;
  }

  const assignments = data.assignments.filter((a) => a.submissionId === id);
  const allComplete = assignments.every((a) => a.status === "completed");

  return (
    <div>
      <div className="flex items-center justify-between mb-6 no-print">
        <Link
          href={`/admin/submissions/${id}`}
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Submission
        </Link>
        <div className="flex gap-3">
          <Link href={`/reports/${id}`} target="_blank">
            <Button variant="outline" size="sm">
              <ExternalLink className="h-4 w-4" />
              Web View
            </Button>
          </Link>
          <PdfExport />
        </div>
      </div>

      {!allComplete && (
        <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg text-sm text-warning no-print">
          Not all reviewers have completed their evaluations. This report shows
          available data only.
        </div>
      )}

      <div className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
        <ReportView
          submission={submission}
          assignments={assignments}
          data={data}
        />
      </div>
    </div>
  );
}
