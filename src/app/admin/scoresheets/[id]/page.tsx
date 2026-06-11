"use client";

import { use, useState } from "react";
import { useStore } from "@/hooks/useStore";
import { ScoresheetBuilder } from "@/components/scoresheet/builder";
import { Button } from "@/components/ui/button";
import { Loading } from "@/components/ui/loading";
import type { Scoresheet } from "@/lib/types";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

export default function EditScoresheetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data, loaded, update } = useStore();
  const [saving, setSaving] = useState(false);
  const [scoresheet, setScoresheet] = useState<Scoresheet | null>(null);

  if (!loaded || !data) return <Loading />;

  const original = data.scoresheets.find((s) => s.id === id);
  if (!original) {
    return <p className="text-muted text-center py-16">Scoresheet not found.</p>;
  }

  const current = scoresheet ?? original;

  const handleSave = () => {
    setSaving(true);
    update((d) => {
      const idx = d.scoresheets.findIndex((s) => s.id === id);
      if (idx >= 0) {
        d.scoresheets[idx] = {
          ...current,
          updatedAt: new Date().toISOString(),
        };
      }
      return d;
    });
    setTimeout(() => setSaving(false), 500);
  };

  return (
    <div>
      <Link
        href="/admin/scoresheets"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Scoresheets
      </Link>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Edit Scoresheet</h1>
          <p className="text-muted mt-1">
            Changes won&apos;t affect completed reviews (snapshots are preserved).
          </p>
        </div>
        <Button onClick={handleSave} loading={saving}>
          <Save className="h-4 w-4" />
          Save Changes
        </Button>
      </div>

      <div className="mt-8 max-w-3xl">
        <ScoresheetBuilder
          scoresheet={current}
          onChange={(s) => setScoresheet(s)}
        />
      </div>
    </div>
  );
}
