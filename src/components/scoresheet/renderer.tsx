"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import type { CriteriaResponse, Scoresheet } from "@/lib/types";

interface ScoresheetRendererProps {
  scoresheet: Scoresheet;
  responses: CriteriaResponse[];
  onChange: (responses: CriteriaResponse[]) => void;
  readOnly?: boolean;
}

export function ScoresheetRenderer({
  scoresheet,
  responses,
  onChange,
  readOnly = false,
}: ScoresheetRendererProps) {
  const getResponse = (criteriaId: string) =>
    responses.find((r) => r.criteriaId === criteriaId);

  const updateResponse = (criteriaId: string, update: Partial<CriteriaResponse>) => {
    const existing = responses.find((r) => r.criteriaId === criteriaId);
    if (existing) {
      onChange(
        responses.map((r) =>
          r.criteriaId === criteriaId ? { ...r, ...update } : r
        )
      );
    } else {
      onChange([...responses, { criteriaId, ...update }]);
    }
  };

  return (
    <div className="space-y-8">
      {scoresheet.categories.map((category) => (
        <div key={category.id} className="bg-surface rounded-xl border border-border overflow-hidden">
          <div className="px-5 py-3 bg-navy/5 border-b border-border">
            <h4 className="font-semibold text-foreground">{category.name}</h4>
          </div>
          <div className="p-5 space-y-5">
            {category.criteria.map((criteria) => {
              const response = getResponse(criteria.id);

              if (readOnly) {
                return (
                  <div key={criteria.id} className="space-y-1">
                    <p className="text-sm font-medium text-foreground">
                      {criteria.name}
                      {criteria.required && <span className="text-coral ml-1">*</span>}
                    </p>
                    {criteria.description && (
                      <p className="text-xs text-muted">{criteria.description}</p>
                    )}
                    <div className="mt-1 p-3 bg-cream rounded-lg text-sm">
                      {criteria.type === "numeric" && (
                        <span>
                          {response?.numericValue ?? "—"}
                          {criteria.maxScore ? ` / ${criteria.maxScore}` : ""}
                        </span>
                      )}
                      {criteria.type === "dropdown" && (
                        <span>{response?.dropdownValue ?? "—"}</span>
                      )}
                      {criteria.type === "comment" && (
                        <span className="whitespace-pre-wrap">
                          {response?.commentValue || "—"}
                        </span>
                      )}
                    </div>
                  </div>
                );
              }

              return (
                <div key={criteria.id}>
                  {criteria.type === "numeric" && (
                    <Input
                      id={criteria.id}
                      label={`${criteria.name}${criteria.required ? " *" : ""}`}
                      type="number"
                      min={0}
                      max={criteria.maxScore}
                      placeholder={`0 - ${criteria.maxScore}`}
                      value={response?.numericValue ?? ""}
                      onChange={(e) =>
                        updateResponse(criteria.id, {
                          numericValue: e.target.value
                            ? Number(e.target.value)
                            : undefined,
                        })
                      }
                    />
                  )}
                  {criteria.type === "dropdown" && (
                    <Select
                      id={criteria.id}
                      label={`${criteria.name}${criteria.required ? " *" : ""}`}
                      placeholder="Select an option"
                      options={(criteria.options ?? []).map((o) => ({
                        value: o,
                        label: o,
                      }))}
                      value={response?.dropdownValue ?? ""}
                      onChange={(e) =>
                        updateResponse(criteria.id, {
                          dropdownValue: e.target.value,
                        })
                      }
                    />
                  )}
                  {criteria.type === "comment" && (
                    <Textarea
                      id={criteria.id}
                      label={`${criteria.name}${criteria.required ? " *" : ""}`}
                      placeholder="Enter your comments..."
                      value={response?.commentValue ?? ""}
                      onChange={(e) =>
                        updateResponse(criteria.id, {
                          commentValue: e.target.value,
                        })
                      }
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
