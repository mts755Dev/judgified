"use client";

import { useStore } from "@/hooks/useStore";
import { useAuth } from "@/hooks/useAuth";
import { Loading } from "@/components/ui/loading";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDate, statusLabel } from "@/lib/utils";
import { History, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ReviewerHistoryPage() {
  const { data, loaded } = useStore();
  const { user } = useAuth();

  if (!loaded || !data || !user) return <Loading />;

  const completed = data.assignments
    .filter((a) => a.reviewerId === user.id)
    .sort((a, b) => {
      const dateA = a.completedAt ?? a.assignedAt;
      const dateB = b.completedAt ?? b.assignedAt;
      return dateB.localeCompare(dateA);
    });

  const totalEarnings = completed
    .filter((a) => a.status === "completed")
    .reduce((sum, a) => sum + a.payoutAmount, 0);

  return (
    <div>
      <h1 className="text-2xl font-bold">Review History</h1>
      <p className="text-muted mt-1">
        All your past and current review assignments.
      </p>

      <div className="mt-4 p-4 bg-surface rounded-xl border border-border inline-flex items-center gap-3">
        <span className="text-sm text-muted">Lifetime earnings:</span>
        <span className="text-xl font-bold text-success">${totalEarnings}</span>
      </div>

      {completed.length === 0 ? (
        <EmptyState
          icon={History}
          title="No review history"
          description="Completed reviews will appear here."
        />
      ) : (
        <div className="mt-6 bg-surface rounded-xl border border-border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-cream/50">
                <th className="text-left text-xs font-medium text-muted px-6 py-3">
                  Team
                </th>
                <th className="text-left text-xs font-medium text-muted px-6 py-3">
                  Division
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
                <th className="text-right text-xs font-medium text-muted px-6 py-3">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {completed.map((a) => {
                const sub = data.submissions.find((s) => s.id === a.submissionId);
                return (
                  <tr
                    key={a.id}
                    className="border-b border-border last:border-0 hover:bg-cream/30"
                  >
                    <td className="px-6 py-3.5 text-sm font-medium">
                      {sub?.teamName}
                    </td>
                    <td className="px-6 py-3.5 text-sm">
                      {sub?.division} L{sub?.level}
                    </td>
                    <td className="px-6 py-3.5 text-sm text-muted">
                      {formatDate(a.completedAt ?? a.assignedAt)}
                    </td>
                    <td className="px-6 py-3.5 text-sm font-medium">
                      ${a.payoutAmount}
                    </td>
                    <td className="px-6 py-3.5">
                      <Badge variant={a.status}>{statusLabel(a.status)}</Badge>
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <Link href={`/reviewer/reviews/${a.id}`}>
                        <Button variant="ghost" size="sm">
                          View
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Button>
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
