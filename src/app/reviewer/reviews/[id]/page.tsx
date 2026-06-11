"use client";

import { use, useState } from "react";
import { useStore } from "@/hooks/useStore";
import { useAuth } from "@/hooks/useAuth";
import { Loading } from "@/components/ui/loading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { ScoresheetRenderer } from "@/components/scoresheet/renderer";
import { updateSubmissionStatus } from "@/lib/store";
import { getYouTubeEmbedUrl, formatDate, statusLabel } from "@/lib/utils";
import type { CriteriaResponse } from "@/lib/types";
import { ArrowLeft, Save, Send, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ReviewerReviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data, loaded, update } = useStore();
  const { user } = useAuth();
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!loaded || !data || !user) return <Loading />;

  const assignment = data.assignments.find((a) => a.id === id);
  if (!assignment || assignment.reviewerId !== user.id) {
    return <p className="text-muted text-center py-16">Review not found.</p>;
  }

  const submission = data.submissions.find((s) => s.id === assignment.submissionId);
  const scoresheet =
    assignment.scoresheetSnapshot ??
    data.scoresheets.find((s) => s.id === assignment.scoresheetId);
  const isCompleted = assignment.status === "completed";

  const responses = assignment.responses ?? [];
  const writtenFeedback = assignment.writtenFeedback ?? "";
  const summaryFeedback = assignment.summaryFeedback ?? "";

  const updateAssignment = (partial: Partial<typeof assignment>) => {
    update((d) => {
      const a = d.assignments.find((x) => x.id === id);
      if (a) Object.assign(a, partial);
      return d;
    });
  };

  const handleSave = () => {
    setSaving(true);
    if (assignment.status === "assigned") {
      updateAssignment({ status: "in_progress" });
    }
    setTimeout(() => setSaving(false), 400);
  };

  const validateResponses = () => {
    if (!scoresheet) return false;
    for (const cat of scoresheet.categories) {
      for (const cr of cat.criteria) {
        if (!cr.required) continue;
        const resp = responses.find((r) => r.criteriaId === cr.id);
        if (!resp) return false;
        if (cr.type === "numeric" && resp.numericValue === undefined) return false;
        if (cr.type === "dropdown" && !resp.dropdownValue) return false;
        if (cr.type === "comment" && !resp.commentValue?.trim()) return false;
      }
    }
    return writtenFeedback.trim().length > 0;
  };

  const handleSubmit = () => {
    if (!validateResponses()) {
      alert("Please complete all required fields and written feedback before submitting.");
      return;
    }

    setSubmitting(true);
    update((d) => {
      const a = d.assignments.find((x) => x.id === id);
      if (a) {
        a.status = "completed";
        a.completedAt = new Date().toISOString();
      }
      updateSubmissionStatus(d, assignment.submissionId);
      return d;
    });

    setTimeout(() => {
      router.push("/reviewer");
    }, 600);
  };

  return (
    <div>
      <Link
        href="/reviewer"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to My Reviews
      </Link>

      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">{submission?.teamName}</h1>
            <Badge variant={assignment.status}>
              {statusLabel(assignment.status)}
            </Badge>
          </div>
          <p className="text-muted mt-1">
            {submission?.organizationName} &middot; {submission?.division} Level{" "}
            {submission?.level}
          </p>
        </div>
        {!isCompleted && (
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleSave} loading={saving}>
              <Save className="h-4 w-4" />
              Save Draft
            </Button>
            <Button onClick={handleSubmit} loading={submitting}>
              <Send className="h-4 w-4" />
              Submit Review
            </Button>
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Routine Video</CardTitle>
            </CardHeader>
            <CardBody>
              <div className="aspect-video rounded-lg overflow-hidden bg-navy/5">
                <iframe
                  src={getYouTubeEmbedUrl(submission?.videoUrl ?? "")}
                  className="w-full h-full"
                  allowFullScreen
                  title="Routine video"
                />
              </div>
              <a
                href={submission?.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-coral hover:underline mt-3"
              >
                Open in YouTube
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </CardBody>
          </Card>

          {scoresheet && (
            <div>
              <h2 className="text-lg font-semibold mb-4">Scoresheet</h2>
              <ScoresheetRenderer
                scoresheet={scoresheet}
                responses={responses}
                onChange={(r) => updateAssignment({ responses: r })}
                readOnly={isCompleted}
              />
            </div>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Written Feedback</CardTitle>
            </CardHeader>
            <CardBody className="space-y-4">
              <Textarea
                id="writtenFeedback"
                label="Detailed Feedback"
                placeholder="Provide comprehensive written feedback for the coach..."
                value={writtenFeedback}
                onChange={(e) =>
                  updateAssignment({ writtenFeedback: e.target.value })
                }
                disabled={isCompleted}
              />
              <Textarea
                id="summaryFeedback"
                label="Summary (one line)"
                placeholder="Brief summary of your evaluation..."
                value={summaryFeedback}
                onChange={(e) =>
                  updateAssignment({ summaryFeedback: e.target.value })
                }
                disabled={isCompleted}
                className="min-h-[60px]"
              />
            </CardBody>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Review Details</CardTitle>
            </CardHeader>
            <CardBody className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">Event</span>
                <span className="font-medium">{submission?.eventType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Payout</span>
                <span className="font-medium text-success">
                  ${assignment.payoutAmount}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Assigned</span>
                <span className="font-medium">
                  {formatDate(assignment.assignedAt)}
                </span>
              </div>
              {assignment.completedAt && (
                <div className="flex justify-between">
                  <span className="text-muted">Completed</span>
                  <span className="font-medium">
                    {formatDate(assignment.completedAt)}
                  </span>
                </div>
              )}
            </CardBody>
          </Card>

          {submission?.notesForReviewers && (
            <Card>
              <CardHeader>
                <CardTitle>Coach Notes</CardTitle>
              </CardHeader>
              <CardBody>
                <p className="text-sm leading-relaxed">
                  {submission.notesForReviewers}
                </p>
              </CardBody>
            </Card>
          )}

          {assignment.adminNotes && (
            <Card>
              <CardHeader>
                <CardTitle>Admin Notes</CardTitle>
              </CardHeader>
              <CardBody>
                <p className="text-sm leading-relaxed">{assignment.adminNotes}</p>
              </CardBody>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
