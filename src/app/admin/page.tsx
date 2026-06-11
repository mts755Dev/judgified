"use client";

import { useStore } from "@/hooks/useStore";
import { useAuth } from "@/hooks/useAuth";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loading } from "@/components/ui/loading";
import { getReviewerWorkload } from "@/lib/store";
import { formatDate, statusLabel } from "@/lib/utils";
import {
  ClipboardList,
  Clock,
  CheckCircle2,
  Users,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function AdminDashboard() {
  const { data, loaded } = useStore();
  const { user } = useAuth();

  if (!loaded || !data) return <Loading />;

  const openCount = data.submissions.filter((s) => s.status === "open").length;
  const inProgressCount = data.submissions.filter((s) => s.status === "in_progress").length;
  const completedCount = data.submissions.filter((s) => s.status === "completed").length;

  const reviewers = data.users.filter((u) => u.role === "reviewer");
  const certifiedCount = reviewers.filter(
    (r) => r.reviewerProfile?.certificationStatus === "certified"
  ).length;
  const pendingCerts = reviewers.filter(
    (r) => r.reviewerProfile?.certificationStatus === "pending"
  ).length;

  const pendingAssignments = data.assignments.filter((a) => a.status === "assigned").length;

  const recentSubmissions = [...data.submissions]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">
          Welcome back, {user?.name?.split(" ")[0]}
        </h1>
        <p className="text-muted mt-1">Here&apos;s what&apos;s happening across the platform.</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
        <StatCard label="Open Reviews" value={openCount} icon={ClipboardList} color="coral" delay={0.05} />
        <StatCard label="In Progress" value={inProgressCount} icon={Clock} color="warning" delay={0.1} />
        <StatCard label="Completed" value={completedCount} icon={CheckCircle2} color="success" delay={0.15} />
        <StatCard label="Pending Assignments" value={pendingAssignments} icon={AlertTriangle} color="navy" delay={0.2} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Recent Submissions</CardTitle>
          </CardHeader>
          <CardBody className="p-0">
            {recentSubmissions.map((sub) => {
              const pkg = data.packages.find((p) => p.id === sub.packageId);
              return (
                <Link
                  key={sub.id}
                  href={`/admin/submissions/${sub.id}`}
                  className="flex items-center justify-between px-6 py-3.5 border-b border-border last:border-0 hover:bg-cream transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium">{sub.teamName}</p>
                    <p className="text-xs text-muted">
                      {sub.division} L{sub.level} &middot; {pkg?.name}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={sub.status}>{statusLabel(sub.status)}</Badge>
                    <ArrowRight className="h-4 w-4 text-muted" />
                  </div>
                </Link>
              );
            })}
          </CardBody>
        </Card>

        <Card>
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Reviewer Workloads</CardTitle>
            <Link href="/admin/reviewers" className="text-xs text-coral hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardBody className="p-0">
            {reviewers
              .filter((r) => r.reviewerProfile?.isActive)
              .map((reviewer) => {
                const workload = getReviewerWorkload(data, reviewer.id);
                const limit = reviewer.reviewerProfile?.workloadLimit ?? 0;
                const pct = limit > 0 ? (workload / limit) * 100 : 0;

                return (
                  <div
                    key={reviewer.id}
                    className="px-6 py-3.5 border-b border-border last:border-0"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium">{reviewer.name}</p>
                      <span className="text-xs text-muted">
                        {workload}/{limit} active
                      </span>
                    </div>
                    <div className="h-1.5 bg-cream rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          pct >= 100 ? "bg-error" : pct >= 75 ? "bg-warning" : "bg-success"
                        }`}
                        style={{ width: `${Math.min(pct, 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </CardBody>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Certification Status</CardTitle>
        </CardHeader>
        <CardBody>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
              <Users className="h-5 w-5 text-success" />
              <div>
                <p className="text-2xl font-bold text-success">{certifiedCount}</p>
                <p className="text-xs text-muted">Certified & Active</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-lg border border-amber-200">
              <Clock className="h-5 w-5 text-warning" />
              <div>
                <p className="text-2xl font-bold text-warning">{pendingCerts}</p>
                <p className="text-xs text-muted">Pending Certification</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-red-50 rounded-lg border border-red-200">
              <AlertTriangle className="h-5 w-5 text-error" />
              <div>
                <p className="text-2xl font-bold text-error">
                  {reviewers.filter((r) => r.reviewerProfile?.certificationStatus === "expired").length}
                </p>
                <p className="text-xs text-muted">Expired</p>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
