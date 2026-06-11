"use client";

import { use, useState, useEffect } from "react";
import type { ReviewerProfile } from "@/lib/types";
import { useStore } from "@/hooks/useStore";
import { Loading } from "@/components/ui/loading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Card, CardBody, CardHeader, CardTitle } from "@/components/ui/card";
import { SPECIALTIES } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import type { CertificationStatus } from "@/lib/types";

export default function ReviewerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data, loaded, update } = useStore();
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<ReviewerProfile | null>(null);

  const reviewer = data?.users.find((u) => u.id === id && u.role === "reviewer");

  useEffect(() => {
    if (reviewer?.reviewerProfile) {
      setProfile({ ...reviewer.reviewerProfile });
    }
  }, [reviewer?.id]);

  if (!loaded || !data) return <Loading />;

  if (!reviewer?.reviewerProfile || !profile) {
    return <p className="text-muted text-center py-16">Reviewer not found.</p>;
  }

  const handleSave = () => {
    setSaving(true);
    update((d) => {
      const user = d.users.find((u) => u.id === id);
      if (user?.reviewerProfile) {
        user.reviewerProfile = { ...profile };
      }
      return d;
    });
    setTimeout(() => setSaving(false), 500);
  };

  const updateProfile = (partial: Partial<ReviewerProfile>) => {
    setProfile((prev) => (prev ? { ...prev, ...partial } : prev));
  };

  const toggleSpecialty = (specialty: string) => {
    setProfile((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        specialties: prev.specialties.includes(specialty)
          ? prev.specialties.filter((s) => s !== specialty)
          : [...prev.specialties, specialty],
      };
    });
  };

  const completedReviews = data.assignments.filter(
    (a) => a.reviewerId === id && a.status === "completed"
  );

  return (
    <div>
      <Link
        href="/admin/reviewers"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Reviewers
      </Link>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{reviewer.name}</h1>
          <p className="text-muted mt-1">{reviewer.email}</p>
        </div>
        <Button onClick={handleSave} loading={saving}>
          <Save className="h-4 w-4" />
          Save Changes
        </Button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Certification</CardTitle>
          </CardHeader>
          <CardBody className="space-y-4">
            <Select
              id="certStatus"
              label="Certification Status"
              options={[
                { value: "pending", label: "Pending" },
                { value: "certified", label: "Certified" },
                { value: "expired", label: "Expired" },
              ]}
              value={profile.certificationStatus}
              onChange={(e) =>
                updateProfile({
                  certificationStatus: e.target.value as CertificationStatus,
                })
              }
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                id="certDate"
                label="Certification Date"
                type="date"
                value={profile.certificationDate ?? ""}
                onChange={(e) =>
                  updateProfile({ certificationDate: e.target.value })
                }
              />
              <Input
                id="certExpiry"
                label="Expiration Date"
                type="date"
                value={profile.certificationExpiry ?? ""}
                onChange={(e) =>
                  updateProfile({ certificationExpiry: e.target.value })
                }
              />
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={profile.isActive}
                onChange={(e) => updateProfile({ isActive: e.target.checked })}
                className="rounded border-border"
              />
              Active reviewer (eligible for assignments)
            </label>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Workload & Payout</CardTitle>
          </CardHeader>
          <CardBody className="space-y-4">
            <Input
              id="workloadLimit"
              label="Workload Limit (max active assignments)"
              type="number"
              min={1}
              value={profile.workloadLimit}
              onChange={(e) =>
                updateProfile({ workloadLimit: Number(e.target.value) })
              }
            />
            <Input
              id="payoutRate"
              label="Default Payout Rate ($)"
              type="number"
              min={0}
              value={profile.payoutRate}
              onChange={(e) =>
                updateProfile({ payoutRate: Number(e.target.value) })
              }
            />
            <div>
              <p className="text-sm font-medium mb-2">Specialties</p>
              <div className="flex flex-wrap gap-2">
                {SPECIALTIES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleSpecialty(s)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                      profile.specialties.includes(s)
                        ? "bg-navy text-white border-navy"
                        : "bg-surface border-border hover:border-navy/30"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </CardBody>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Profile</CardTitle>
          </CardHeader>
          <CardBody>
            <Textarea
              id="bio"
              label="Bio"
              value={profile.bio ?? ""}
              onChange={(e) => updateProfile({ bio: e.target.value })}
            />
          </CardBody>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Review History ({completedReviews.length})</CardTitle>
          </CardHeader>
          <CardBody className="p-0">
            {completedReviews.length === 0 ? (
              <p className="px-6 py-8 text-sm text-muted text-center">
                No completed reviews yet.
              </p>
            ) : (
              completedReviews.map((a) => {
                const sub = data.submissions.find((s) => s.id === a.submissionId);
                return (
                  <div
                    key={a.id}
                    className="flex items-center justify-between px-6 py-3 border-b border-border last:border-0"
                  >
                    <div>
                      <p className="text-sm font-medium">{sub?.teamName}</p>
                      <p className="text-xs text-muted">
                        {formatDate(a.completedAt)} &middot; ${a.payoutAmount}
                      </p>
                    </div>
                    <Badge variant="completed">Completed</Badge>
                  </div>
                );
              })
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
