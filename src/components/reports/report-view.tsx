"use client";

import type { AppData, Assignment, Submission } from "@/lib/types";
import { ScoresheetRenderer } from "@/components/scoresheet/renderer";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { Shield, Users, Calendar, Trophy } from "lucide-react";

interface ReportViewProps {
  submission: Submission;
  assignments: Assignment[];
  data: AppData;
  showHeader?: boolean;
}

export function ReportView({ submission, assignments, data, showHeader = true }: ReportViewProps) {
  const pkg = data.packages.find((p) => p.id === submission.packageId);
  const completedAssignments = assignments.filter((a) => a.status === "completed");

  return (
    <div id="report-content" className="bg-surface">
      {showHeader && (
        <div className="bg-navy text-white px-8 py-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-lg bg-coral flex items-center justify-center">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold">Judgified Review Report</h1>
              <p className="text-white/60 text-sm">Professional Cheer Routine Evaluation</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <Users className="h-4 w-4 text-coral" />
              <div>
                <p className="text-xs text-white/50">Team</p>
                <p className="text-sm font-medium">{submission.teamName}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Trophy className="h-4 w-4 text-coral" />
              <div>
                <p className="text-xs text-white/50">Division / Level</p>
                <p className="text-sm font-medium">
                  {submission.division} — Level {submission.level}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="h-4 w-4 text-coral" />
              <div>
                <p className="text-xs text-white/50">Event</p>
                <p className="text-sm font-medium">{submission.eventType}</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-white/50">Organization</p>
              <p className="text-sm font-medium">{submission.organizationName}</p>
            </div>
          </div>
        </div>
      )}

      <div className="px-8 py-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted">Review Package</p>
            <p className="font-semibold">{pkg?.name}</p>
          </div>
          <Badge variant="completed">Completed</Badge>
        </div>
        {submission.notesForReviewers && (
          <div className="mt-4 p-4 bg-cream rounded-lg">
            <p className="text-xs font-medium text-muted mb-1">Coach Notes</p>
            <p className="text-sm">{submission.notesForReviewers}</p>
          </div>
        )}
      </div>

      {completedAssignments.map((assignment, idx) => {
        const reviewer = data.users.find((u) => u.id === assignment.reviewerId);
        const scoresheet =
          assignment.scoresheetSnapshot ??
          data.scoresheets.find((s) => s.id === assignment.scoresheetId);

        return (
          <div key={assignment.id} className="px-8 py-6 border-b border-border">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold text-lg">
                  Reviewer {idx + 1}: {reviewer?.name}
                </h3>
                <p className="text-sm text-muted">
                  Completed {formatDate(assignment.completedAt)}
                </p>
              </div>
            </div>

            {assignment.summaryFeedback && (
              <div className="mb-6 p-4 bg-navy/5 rounded-lg border border-navy/10">
                <p className="text-xs font-medium text-navy mb-1">Summary</p>
                <p className="text-sm font-medium">{assignment.summaryFeedback}</p>
              </div>
            )}

            {scoresheet && (
              <ScoresheetRenderer
                scoresheet={scoresheet}
                responses={assignment.responses ?? []}
                onChange={() => {}}
                readOnly
              />
            )}

            {assignment.writtenFeedback && (
              <div className="mt-6 p-4 bg-cream rounded-lg">
                <p className="text-xs font-medium text-muted mb-2">Written Feedback</p>
                <p className="text-sm whitespace-pre-wrap leading-relaxed">
                  {assignment.writtenFeedback}
                </p>
              </div>
            )}
          </div>
        );
      })}

      <div className="px-8 py-6 text-center text-xs text-muted">
        Generated by Judgified &middot; {formatDate(new Date().toISOString())}
      </div>
    </div>
  );
}
