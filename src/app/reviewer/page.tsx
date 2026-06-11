"use client";

import { useStore } from "@/hooks/useStore";
import { useAuth } from "@/hooks/useAuth";
import { Loading } from "@/components/ui/loading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/ui/stat-card";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDate, statusLabel, getYouTubeThumbnail } from "@/lib/utils";
import { ClipboardCheck, Clock, CheckCircle2, DollarSign, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

export default function ReviewerDashboard() {
  const { data, loaded } = useStore();
  const { user } = useAuth();

  if (!loaded || !data || !user) return <Loading />;

  const myAssignments = data.assignments.filter((a) => a.reviewerId === user.id);
  const active = myAssignments.filter(
    (a) => a.status === "assigned" || a.status === "in_progress"
  );
  const completed = myAssignments.filter((a) => a.status === "completed");
  const totalEarnings = completed.reduce((sum, a) => sum + a.payoutAmount, 0);

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold">My Reviews</h1>
        <p className="text-muted mt-1">
          Welcome back, {user.name.split(" ")[0]}. You have {active.length} active
          review{active.length !== 1 ? "s" : ""}.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-3 gap-4 mt-8">
        <StatCard
          label="Active Reviews"
          value={active.length}
          icon={Clock}
          color="warning"
          delay={0.05}
        />
        <StatCard
          label="Completed"
          value={completed.length}
          icon={CheckCircle2}
          color="success"
          delay={0.1}
        />
        <StatCard
          label="Total Earnings"
          value={`$${totalEarnings}`}
          icon={DollarSign}
          color="coral"
          delay={0.15}
        />
      </div>

      {active.length === 0 ? (
        <EmptyState
          icon={ClipboardCheck}
          title="No active reviews"
          description="You'll see new assignments here when an admin assigns you a review."
        />
      ) : (
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          {active.map((assignment, i) => {
            const submission = data.submissions.find(
              (s) => s.id === assignment.submissionId
            );
            const pkg = data.packages.find(
              (p) => p.id === submission?.packageId
            );
            const thumbnail = submission
              ? getYouTubeThumbnail(submission.videoUrl)
              : null;

            return (
              <motion.div
                key={assignment.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link href={`/reviewer/reviews/${assignment.id}`}>
                  <div className="bg-surface rounded-xl border border-border overflow-hidden hover:shadow-md hover:border-coral/20 transition-all group">
                    {thumbnail && (
                      <div className="relative h-36 bg-navy/5">
                        <Image
                          src={thumbnail}
                          alt=""
                          fill
                          sizes="(min-width: 768px) 50vw, 100vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="p-5">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold group-hover:text-coral transition-colors">
                          {submission?.teamName}
                        </h3>
                        <Badge variant={assignment.status}>
                          {statusLabel(assignment.status)}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted mt-1">
                        {submission?.division} L{submission?.level} &middot;{" "}
                        {pkg?.name}
                      </p>
                      {assignment.adminNotes && (
                        <p className="text-xs text-muted mt-2 line-clamp-2 bg-cream rounded px-2 py-1">
                          {assignment.adminNotes}
                        </p>
                      )}
                      <div className="flex items-center justify-between mt-4">
                        <span className="text-xs text-muted">
                          Assigned {formatDate(assignment.assignedAt)}
                        </span>
                        <span className="text-sm font-medium text-success">
                          ${assignment.payoutAmount}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
