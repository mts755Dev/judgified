"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import type { CriteriaType, Scoresheet, ScoresheetCategory, ScoringCriteria } from "@/lib/types";
import { generateId } from "@/lib/utils";
import { Plus, Trash2, GripVertical } from "lucide-react";

interface ScoresheetBuilderProps {
  scoresheet: Scoresheet;
  onChange: (scoresheet: Scoresheet) => void;
}

export function ScoresheetBuilder({ scoresheet, onChange }: ScoresheetBuilderProps) {
  const update = (partial: Partial<Scoresheet>) => {
    onChange({ ...scoresheet, ...partial, updatedAt: new Date().toISOString() });
  };

  const addCategory = () => {
    const cat: ScoresheetCategory = {
      id: generateId(),
      name: "New Category",
      criteria: [],
    };
    update({ categories: [...scoresheet.categories, cat] });
  };

  const updateCategory = (catId: string, partial: Partial<ScoresheetCategory>) => {
    update({
      categories: scoresheet.categories.map((c) =>
        c.id === catId ? { ...c, ...partial } : c
      ),
    });
  };

  const removeCategory = (catId: string) => {
    update({ categories: scoresheet.categories.filter((c) => c.id !== catId) });
  };

  const addCriteria = (catId: string) => {
    const criteria: ScoringCriteria = {
      id: generateId(),
      name: "New Criteria",
      type: "numeric",
      maxScore: 10,
      required: true,
    };
    updateCategory(catId, {
      criteria: [
        ...(scoresheet.categories.find((c) => c.id === catId)?.criteria ?? []),
        criteria,
      ],
    });
  };

  const updateCriteria = (
    catId: string,
    criteriaId: string,
    partial: Partial<ScoringCriteria>
  ) => {
    const cat = scoresheet.categories.find((c) => c.id === catId);
    if (!cat) return;
    updateCategory(catId, {
      criteria: cat.criteria.map((cr) =>
        cr.id === criteriaId ? { ...cr, ...partial } : cr
      ),
    });
  };

  const removeCriteria = (catId: string, criteriaId: string) => {
    const cat = scoresheet.categories.find((c) => c.id === catId);
    if (!cat) return;
    updateCategory(catId, {
      criteria: cat.criteria.filter((cr) => cr.id !== criteriaId),
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-4">
        <Input
          id="ss-name"
          label="Scoresheet Name"
          value={scoresheet.name}
          onChange={(e) => update({ name: e.target.value })}
        />
        <div />
      </div>
      <Textarea
        id="ss-desc"
        label="Description"
        value={scoresheet.description}
        onChange={(e) => update({ description: e.target.value })}
      />

      {scoresheet.categories.map((category) => (
        <div key={category.id} className="bg-surface rounded-xl border border-border">
          <div className="flex items-center gap-3 px-5 py-3 border-b border-border bg-cream">
            <GripVertical className="h-4 w-4 text-muted" />
            <Input
              id={`cat-${category.id}`}
              value={category.name}
              onChange={(e) => updateCategory(category.id, { name: e.target.value })}
              className="flex-1"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => removeCategory(category.id)}
            >
              <Trash2 className="h-4 w-4 text-error" />
            </Button>
          </div>

          <div className="p-5 space-y-4">
            {category.criteria.map((criteria) => (
              <div
                key={criteria.id}
                className="p-4 rounded-lg border border-border bg-cream/50 space-y-3"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-1 grid md:grid-cols-3 gap-3">
                    <Input
                      id={`cr-name-${criteria.id}`}
                      label="Criteria Name"
                      value={criteria.name}
                      onChange={(e) =>
                        updateCriteria(category.id, criteria.id, { name: e.target.value })
                      }
                    />
                    <Select
                      id={`cr-type-${criteria.id}`}
                      label="Type"
                      options={[
                        { value: "numeric", label: "Numeric Score" },
                        { value: "dropdown", label: "Dropdown" },
                        { value: "comment", label: "Written Comment" },
                      ]}
                      value={criteria.type}
                      onChange={(e) =>
                        updateCriteria(category.id, criteria.id, {
                          type: e.target.value as CriteriaType,
                        })
                      }
                    />
                    {criteria.type === "numeric" && (
                      <Input
                        id={`cr-max-${criteria.id}`}
                        label="Max Score"
                        type="number"
                        value={criteria.maxScore ?? 10}
                        onChange={(e) =>
                          updateCriteria(category.id, criteria.id, {
                            maxScore: Number(e.target.value),
                          })
                        }
                      />
                    )}
                    {criteria.type === "dropdown" && (
                      <Input
                        id={`cr-opts-${criteria.id}`}
                        label="Options (comma-separated)"
                        value={(criteria.options ?? []).join(", ")}
                        onChange={(e) =>
                          updateCriteria(category.id, criteria.id, {
                            options: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                          })
                        }
                      />
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeCriteria(category.id, criteria.id)}
                    className="mt-6"
                  >
                    <Trash2 className="h-4 w-4 text-error" />
                  </Button>
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={criteria.required}
                    onChange={(e) =>
                      updateCriteria(category.id, criteria.id, {
                        required: e.target.checked,
                      })
                    }
                    className="rounded border-border"
                  />
                  Required field
                </label>
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={() => addCriteria(category.id)}>
              <Plus className="h-4 w-4" />
              Add Criteria
            </Button>
          </div>
        </div>
      ))}

      <Button variant="outline" onClick={addCategory}>
        <Plus className="h-4 w-4" />
        Add Category
      </Button>
    </div>
  );
}
