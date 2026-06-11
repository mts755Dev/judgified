"use client";

import { useStore } from "@/hooks/useStore";
import { Loading } from "@/components/ui/loading";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { Plus, ClipboardList, ExternalLink } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function ScoresheetsPage() {
  const { data, loaded } = useStore();

  if (!loaded || !data) return <Loading />;

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Scoresheets</h1>
          <p className="text-muted mt-1">
            Create and manage custom scoring templates for reviews.
          </p>
        </div>
        <Link href="/admin/scoresheets/new">
          <Button>
            <Plus className="h-4 w-4" />
            New Scoresheet
          </Button>
        </Link>
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-4">
        {data.scoresheets.map((sheet, i) => {
          const categoryCount = sheet.categories.length;
          const criteriaCount = sheet.categories.reduce(
            (sum, c) => sum + c.criteria.length,
            0
          );
          const usageCount = data.assignments.filter(
            (a) => a.scoresheetId === sheet.id
          ).length;

          return (
            <motion.div
              key={sheet.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-surface rounded-xl border border-border p-6 hover:shadow-md hover:border-coral/20 transition-all"
            >
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-lg bg-navy/8 flex items-center justify-center">
                  <ClipboardList className="h-5 w-5 text-navy" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{sheet.name}</h3>
                  <p className="text-sm text-muted mt-1 line-clamp-2">
                    {sheet.description}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 mt-4 text-xs text-muted">
                <span>{categoryCount} categories</span>
                <span>{criteriaCount} criteria</span>
                <span>Used in {usageCount} reviews</span>
              </div>

              <p className="text-xs text-muted mt-2">
                Updated {formatDate(sheet.updatedAt)}
              </p>

              <Link href={`/admin/scoresheets/${sheet.id}`} className="block mt-4">
                <Button variant="outline" size="sm" className="w-full">
                  Edit Scoresheet
                  <ExternalLink className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
