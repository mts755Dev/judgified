"use client";

import { use, useState } from "react";
import { useStore } from "@/hooks/useStore";
import { Loading } from "@/components/ui/loading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import {
  cloneScoresheet,
  getReviewerWorkload,
  isReviewerAvailable,
  updateSubmissionStatus,
} from "@/lib/store";
import { formatDate, getYouTubeEmbedUrl, statusLabel, generateId } from "@/lib/utils";
import { ArrowLeft, ExternalLink, Plus, UserPlus, FileText } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SubmissionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data, loaded, update } = useStore();
  const router = useRouter();
  const [assignModal, setAssignModal] = useState(false);
  const [selectedReviewer, setSelectedReviewer] = useState("");
  const [adminNotes, setAdminNotes] = useState("");

  if (!loaded || !data) return <Loading />;

  const submission = data.submissions.find((s) => s.id === id);
  if (!submission) {
    return (
      <div className="text-center py-16">
        <p className="text-muted">Submission not found.</p>
        <Link href="/admin/submissions">
          <Button variant="outline" className="mt-4">Back</Button>
        </Link>
      </div>
    );
  }

  const pkg = data.packages.find((p) => p.id === submission.packageId);
  const scoresheet = data.scoresheets.find((s) => s.id === pkg?.scoresheetId);
  const assignments = data.assignments.filter((a) => a.submissionId === id);
  const completedCount = assignments.filter((a) => a.status === "completed").length;
  const allComplete =
    completedCount >= (pkg?.reviewerCount ?? 1) &&
    assignments.every((a) => a.status === "completed");

  const availableReviewers = data.users
    .filter((u) => u.role === "reviewer")
    .filter((u) => !assignments.some((a) => a.reviewerId === u.id))
    .map((u) => ({
      user: u,
      available: isReviewerAvailable(data, u.id),
      workload: getReviewerWorkload(data, u.id),
      limit: u.reviewerProfile?.workloadLimit ?? 0,
    }));

  const handleAssign = () => {
    if (!selectedReviewer || !pkg || !scoresheet) return;

    update((d) => {
      d.assignments.push({
        id: generateId(),
        submissionId: id,
        reviewerId: selectedReviewer,
        status: "assigned",
        adminNotes,
        payoutAmount: pkg.payoutAmount,
        scoresheetId: scoresheet.id,
        scoresheetSnapshot: cloneScoresheet(scoresheet),
        assignedAt: new Date().toISOString(),
      });
      updateSubmissionStatus(d, id);
      return d;
    });

    setAssignModal(false);
    setSelectedReviewer("");
    setAdminNotes("");
  };

  const handleReassign = (assignmentId: string, newReviewerId: string) => {
    update((d) => {
      const assignment = d.assignments.find((a) => a.id === assignmentId);
      if (assignment) {
        assignment.reviewerId = newReviewerId;
        assignment.status = "assigned";
        assignment.assignedAt = new Date().toISOString();
      }
      return d;
    });
  };

  return (
    <div>
      <Link
        href="/admin/submissions"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Submissions
      </Link>

      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">{submission.teamName}</h1>
            <Badge variant={submission.status}>{statusLabel(submission.status)}</Badge>
          </div>
          <p className="text-muted mt-1">
            {submission.organizationName} &middot; {submission.division} Level {submission.level} &middot;{" "}
            {submission.eventType}
          </p>
        </div>
        {allComplete && (
          <Link href={`/admin/reports/${id}`}>
            <Button variant="secondary">
              <FileText className="h-4 w-4" />
              View Report
            </Button>
          </Link>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Video</CardTitle>
            </CardHeader>
            <CardBody>
              <div className="aspect-video rounded-lg overflow-hidden bg-navy/5">
                <iframe
                  src={getYouTubeEmbedUrl(submission.videoUrl)}
                  className="w-full h-full"
                  allowFullScreen
                  title="Routine video"
                />
              </div>
              <a
                href={submission.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-coral hover:underline mt-3"
              >
                Open in YouTube
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </CardBody>
          </Card>

          {submission.notesForReviewers && (
            <Card>
              <CardHeader>
                <CardTitle>Notes for Reviewers</CardTitle>
              </CardHeader>
              <CardBody>
                <p className="text-sm leading-relaxed">{submission.notesForReviewers}</p>
              </CardBody>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardBody className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">Package</span>
                <span className="font-medium">{pkg?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Reviewers Needed</span>
                <span className="font-medium">{pkg?.reviewerCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Assigned</span>
                <span className="font-medium">
                  {assignments.length} / {pkg?.reviewerCount}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Completed</span>
                <span className="font-medium">{completedCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Payout per Reviewer</span>
                <span className="font-medium">${pkg?.payoutAmount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Created</span>
                <span className="font-medium">{formatDate(submission.createdAt)}</span>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader className="flex items-center justify-between">
              <CardTitle>Assignments</CardTitle>
              <Button size="sm" onClick={() => setAssignModal(true)}>
                <UserPlus className="h-4 w-4" />
                Assign
              </Button>
            </CardHeader>
            <CardBody className="p-0">
              {assignments.length === 0 ? (
                <p className="px-6 py-8 text-sm text-muted text-center">
                  No reviewers assigned yet.
                </p>
              ) : (
                assignments.map((a) => {
                  const reviewer = data.users.find((u) => u.id === a.reviewerId);
                  return (
                    <div
                      key={a.id}
                      className="px-6 py-4 border-b border-border last:border-0"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium">{reviewer?.name}</p>
                        <Badge variant={a.status}>{statusLabel(a.status)}</Badge>
                      </div>
                      {a.adminNotes && (
                        <p className="text-xs text-muted mt-1">{a.adminNotes}</p>
                      )}
                      {a.completedAt && (
                        <p className="text-xs text-muted mt-1">
                          Completed {formatDate(a.completedAt)}
                        </p>
                      )}
                    </div>
                  );
                })
              )}
            </CardBody>
          </Card>
        </div>
      </div>

      <Modal
        open={assignModal}
        onClose={() => setAssignModal(false)}
        title="Assign Reviewer"
      >
        <div className="space-y-4">
          <Select
            id="reviewer"
            label="Select Reviewer"
            placeholder="Choose a reviewer"
            options={availableReviewers.map(({ user, available, workload, limit }) => ({
              value: user.id,
              label: `${user.name} (${workload}/${limit})${!available ? " — Unavailable" : ""}`,
            }))}
            value={selectedReviewer}
            onChange={(e) => setSelectedReviewer(e.target.value)}
          />

          {selectedReviewer && !isReviewerAvailable(data, selectedReviewer) && (
            <p className="text-xs text-warning bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              This reviewer is at capacity or not certified. Assignment may be blocked.
            </p>
          )}

          <Textarea
            id="adminNotes"
            label="Reviewer Notes (optional)"
            placeholder="Specific focus areas for this reviewer..."
            value={adminNotes}
            onChange={(e) => setAdminNotes(e.target.value)}
          />

          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => setAssignModal(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleAssign}
              disabled={
                !selectedReviewer ||
                !isReviewerAvailable(data, selectedReviewer)
              }
            >
              Assign Reviewer
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
