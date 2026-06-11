"use client";

import { useStore } from "@/hooks/useStore";
import { Loading } from "@/components/ui/loading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDate, statusLabel } from "@/lib/utils";
import { Plus, Video, ExternalLink } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function SubmissionsPage() {
  const { data, loaded } = useStore();

  if (!loaded || !data) return <Loading />;

  const submissions = [...data.submissions].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Submissions</h1>
          <p className="text-muted mt-1">Manage review requests and assignments.</p>
        </div>
        <Link href="/admin/submissions/new">
          <Button>
            <Plus className="h-4 w-4" />
            New Submission
          </Button>
        </Link>
      </div>

      {submissions.length === 0 ? (
        <EmptyState
          icon={Video}
          title="No submissions yet"
          description="Create your first review request to get started."
          action={
            <Link href="/admin/submissions/new">
              <Button>
                <Plus className="h-4 w-4" />
                New Submission
              </Button>
            </Link>
          }
        />
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 bg-surface rounded-xl border border-border overflow-hidden"
        >
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-cream/50">
                <th className="text-left text-xs font-medium text-muted px-6 py-3">Team</th>
                <th className="text-left text-xs font-medium text-muted px-6 py-3">Division</th>
                <th className="text-left text-xs font-medium text-muted px-6 py-3">Package</th>
                <th className="text-left text-xs font-medium text-muted px-6 py-3">Status</th>
                <th className="text-left text-xs font-medium text-muted px-6 py-3">Created</th>
                <th className="text-right text-xs font-medium text-muted px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((sub) => {
                const pkg = data.packages.find((p) => p.id === sub.packageId);
                const assignmentCount = data.assignments.filter(
                  (a) => a.submissionId === sub.id
                ).length;

                return (
                  <tr key={sub.id} className="border-b border-border last:border-0 hover:bg-cream/30 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium">{sub.teamName}</p>
                      <p className="text-xs text-muted">{sub.organizationName}</p>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {sub.division} — L{sub.level}
                    </td>
                    <td className="px-6 py-4 text-sm">{pkg?.name}</td>
                    <td className="px-6 py-4">
                      <Badge variant={sub.status}>{statusLabel(sub.status)}</Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted">
                      {formatDate(sub.createdAt)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link href={`/admin/submissions/${sub.id}`}>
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
        </motion.div>
      )}
    </div>
  );
}
