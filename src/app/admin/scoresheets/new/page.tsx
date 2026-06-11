"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/hooks/useStore";
import { ScoresheetBuilder } from "@/components/scoresheet/builder";
import { Button } from "@/components/ui/button";
import { Loading } from "@/components/ui/loading";
import { generateId } from "@/lib/utils";
import type { Scoresheet } from "@/lib/types";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

export default function NewScoresheetPage() {
  const { loaded, update } = useStore();
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  const [scoresheet, setScoresheet] = useState<Scoresheet>({
    id: generateId(),
    name: "",
    description: "",
    categories: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  if (!loaded) return <Loading />;

  const handleSave = () => {
    if (!scoresheet.name.trim()) return;
    setSaving(true);

    update((d) => {
      d.scoresheets.push(scoresheet);
      return d;
    });

    router.push(`/admin/scoresheets/${scoresheet.id}`);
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
          <h1 className="text-2xl font-bold">New Scoresheet</h1>
          <p className="text-muted mt-1">Build a custom scoring template.</p>
        </div>
        <Button onClick={handleSave} loading={saving}>
          <Save className="h-4 w-4" />
          Save Scoresheet
        </Button>
      </div>

      <div className="mt-8 max-w-3xl">
        <ScoresheetBuilder scoresheet={scoresheet} onChange={setScoresheet} />
      </div>
    </div>
  );
}
