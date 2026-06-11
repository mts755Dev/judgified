"use client";

import { useStore } from "@/hooks/useStore";
import { Loading } from "@/components/ui/loading";
import { Badge } from "@/components/ui/badge";
import { getReviewerWorkload } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import { Users, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function ReviewersPage() {
  const { data, loaded } = useStore();

  if (!loaded || !data) return <Loading />;

  const reviewers = data.users.filter((u) => u.role === "reviewer");

  return (
    <div>
      <h1 className="text-2xl font-bold">Reviewers</h1>
      <p className="text-muted mt-1">
        Manage reviewer certifications, workloads, and availability.
      </p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {reviewers.map((reviewer, i) => {
          const profile = reviewer.reviewerProfile!;
          const workload = getReviewerWorkload(data, reviewer.id);
          const pct =
            profile.workloadLimit > 0
              ? (workload / profile.workloadLimit) * 100
              : 0;

          return (
            <motion.div
              key={reviewer.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-surface rounded-xl border border-border p-5 hover:shadow-md hover:border-coral/20 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-navy/10 flex items-center justify-center text-navy font-semibold text-sm">
                    {reviewer.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{reviewer.name}</p>
                    <p className="text-xs text-muted">{reviewer.email}</p>
                  </div>
                </div>
                <Badge variant={profile.certificationStatus}>
                  {profile.certificationStatus}
                </Badge>
              </div>

              {profile.bio && (
                <p className="text-xs text-muted mt-3 line-clamp-2">{profile.bio}</p>
              )}

              <div className="flex flex-wrap gap-1.5 mt-3">
                {profile.specialties.map((s) => (
                  <span
                    key={s}
                    className="text-[10px] px-2 py-0.5 bg-cream rounded-full border border-border"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-4 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted">Workload</span>
                  <span>
                    {workload}/{profile.workloadLimit}
                  </span>
                </div>
                <div className="h-1.5 bg-cream rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      pct >= 100 ? "bg-error" : pct >= 75 ? "bg-warning" : "bg-success"
                    }`}
                    style={{ width: `${Math.min(pct, 100)}%` }}
                  />
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-muted">
                <span>
                  {profile.isActive ? (
                    <Badge variant="active">Active</Badge>
                  ) : (
                    <Badge variant="inactive">Inactive</Badge>
                  )}
                </span>
                <span>Payout: ${profile.payoutRate}/review</span>
              </div>

              <Link href={`/admin/reviewers/${reviewer.id}`} className="block mt-4">
                <Button variant="outline" size="sm" className="w-full">
                  Manage
                  <ExternalLink className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
