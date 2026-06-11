"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/hooks/useStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Loading } from "@/components/ui/loading";
import { DIVISIONS, LEVELS, EVENT_TYPES } from "@/lib/constants";
import { generateId } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewSubmissionPage() {
  const { data, loaded, update } = useStore();
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    teamName: "",
    organizationName: "",
    division: "",
    level: "",
    eventType: "",
    videoUrl: "",
    notesForReviewers: "",
    packageId: "",
  });

  if (!loaded || !data) return <Loading />;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const id = generateId();
    update((d) => {
      d.submissions.push({
        id,
        ...form,
        status: "open",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      return d;
    });

    router.push(`/admin/submissions/${id}`);
  };

  return (
    <div>
      <Link href="/admin/submissions" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground mb-6">
        <ArrowLeft className="h-4 w-4" />
        Back to Submissions
      </Link>

      <h1 className="text-2xl font-bold">New Review Submission</h1>
      <p className="text-muted mt-1">Enter team details and video link for review.</p>

      <form onSubmit={handleSubmit} className="mt-8 max-w-2xl space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <Input
            id="teamName"
            label="Team Name"
            value={form.teamName}
            onChange={(e) => setForm({ ...form, teamName: e.target.value })}
            required
          />
          <Input
            id="organizationName"
            label="Organization / Gym"
            value={form.organizationName}
            onChange={(e) => setForm({ ...form, organizationName: e.target.value })}
            required
          />
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <Select
            id="division"
            label="Division"
            placeholder="Select division"
            options={DIVISIONS.map((d) => ({ value: d, label: d }))}
            value={form.division}
            onChange={(e) => setForm({ ...form, division: e.target.value })}
            required
          />
          <Select
            id="level"
            label="Level"
            placeholder="Select level"
            options={LEVELS.map((l) => ({ value: l, label: `Level ${l}` }))}
            value={form.level}
            onChange={(e) => setForm({ ...form, level: e.target.value })}
            required
          />
          <Select
            id="eventType"
            label="Event Type"
            placeholder="Select event"
            options={EVENT_TYPES.map((e) => ({ value: e, label: e }))}
            value={form.eventType}
            onChange={(e) => setForm({ ...form, eventType: e.target.value })}
            required
          />
        </div>

        <Input
          id="videoUrl"
          label="YouTube Video URL"
          placeholder="https://www.youtube.com/watch?v=..."
          value={form.videoUrl}
          onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
          required
        />

        <Select
          id="packageId"
          label="Review Package"
          placeholder="Select package"
          options={data.packages.map((p) => ({
            value: p.id,
            label: `${p.name} (${p.reviewerCount} reviewer${p.reviewerCount > 1 ? "s" : ""})`,
          }))}
          value={form.packageId}
          onChange={(e) => setForm({ ...form, packageId: e.target.value })}
          required
        />

        <Textarea
          id="notes"
          label="Notes for Reviewers"
          placeholder="Any specific areas to focus on, competition timeline, etc."
          value={form.notesForReviewers}
          onChange={(e) => setForm({ ...form, notesForReviewers: e.target.value })}
        />

        <div className="flex gap-3">
          <Button type="submit" loading={saving}>
            Create Submission
          </Button>
          <Link href="/admin/submissions">
            <Button variant="outline" type="button">Cancel</Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
