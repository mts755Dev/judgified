"use client";

import { useState, useMemo } from "react";
import { useStore } from "@/hooks/useStore";
import { Loading } from "@/components/ui/loading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDate, statusLabel } from "@/lib/utils";
import { Download, BarChart3 } from "lucide-react";
import { isAfter, isBefore, parseISO } from "date-fns";

export default function ActivityReportPage() {
  const { data, loaded } = useStore();
  const [startDate, setStartDate] = useState("2025-01-01");
  const [endDate, setEndDate] = useState(new Date().toISOString().split("T")[0]);

  const rows = useMemo(() => {
    if (!data) return [];

    return data.assignments
      .filter((a) => {
        const date = a.completedAt ?? a.assignedAt;
        const d = parseISO(date);
        return (
          !isBefore(d, parseISO(startDate)) &&
          !isAfter(d, parseISO(endDate + "T23:59:59"))
        );
      })
      .map((a) => {
        const reviewer = data.users.find((u) => u.id === a.reviewerId);
        const submission = data.submissions.find((s) => s.id === a.submissionId);
        const pkg = data.packages.find(
          (p) => p.id === submission?.packageId
        );

        return {
          id: a.id,
          reviewerName: reviewer?.name ?? "Unknown",
          teamName: submission?.teamName ?? "Unknown",
          reviewType: pkg?.name ?? "—",
          dateCompleted: a.completedAt,
          payoutAmount: a.payoutAmount,
          status: a.status,
        };
      })
      .sort((a, b) => {
        const dateA = a.dateCompleted ?? "";
        const dateB = b.dateCompleted ?? "";
        return dateB.localeCompare(dateA);
      });
  }, [data, startDate, endDate]);

  const totalPayout = rows
    .filter((r) => r.status === "completed")
    .reduce((sum, r) => sum + r.payoutAmount, 0);

  const handleExport = () => {
    const csv = [
      "Reviewer Name,Team Reviewed,Review Type,Date Completed,Payout Amount,Status",
      ...rows.map(
        (r) =>
          `"${r.reviewerName}","${r.teamName}","${r.reviewType}","${formatDate(r.dateCompleted)}","$${r.payoutAmount}","${statusLabel(r.status)}"`
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `judgified-activity-${startDate}-to-${endDate}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!loaded || !data) return <Loading />;

  return (
    <div>
      <h1 className="text-2xl font-bold">Reviewer Activity Report</h1>
      <p className="text-muted mt-1">
        Payroll processing report for reviewer activity within a date range.
      </p>

      <div className="mt-6 flex flex-wrap items-end gap-4 p-4 bg-surface rounded-xl border border-border">
        <Input
          id="startDate"
          label="Start Date"
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        <Input
          id="endDate"
          label="End Date"
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
        <Button onClick={handleExport} variant="secondary">
          <Download className="h-4 w-4" />
          Export CSV
        </Button>
      </div>

      <div className="mt-4 flex items-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-4 w-4 text-muted" />
          <span>{rows.length} records</span>
        </div>
        <span className="text-muted">|</span>
        <span>
          Total completed payouts:{" "}
          <strong className="text-success">${totalPayout}</strong>
        </span>
      </div>

      <div className="mt-6 bg-surface rounded-xl border border-border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-cream/50">
              <th className="text-left text-xs font-medium text-muted px-6 py-3">
                Reviewer
              </th>
              <th className="text-left text-xs font-medium text-muted px-6 py-3">
                Team
              </th>
              <th className="text-left text-xs font-medium text-muted px-6 py-3">
                Review Type
              </th>
              <th className="text-left text-xs font-medium text-muted px-6 py-3">
                Completed
              </th>
              <th className="text-left text-xs font-medium text-muted px-6 py-3">
                Payout
              </th>
              <th className="text-left text-xs font-medium text-muted px-6 py-3">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-sm text-muted">
                  No activity found for this date range.
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-border last:border-0 hover:bg-cream/30"
                >
                  <td className="px-6 py-3.5 text-sm font-medium">
                    {row.reviewerName}
                  </td>
                  <td className="px-6 py-3.5 text-sm">{row.teamName}</td>
                  <td className="px-6 py-3.5 text-sm">{row.reviewType}</td>
                  <td className="px-6 py-3.5 text-sm text-muted">
                    {formatDate(row.dateCompleted)}
                  </td>
                  <td className="px-6 py-3.5 text-sm font-medium">
                    ${row.payoutAmount}
                  </td>
                  <td className="px-6 py-3.5">
                    <Badge variant={row.status}>{statusLabel(row.status)}</Badge>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
