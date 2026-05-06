"use client";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CONCEPT_LAYER_LABELS, CONCEPT_SOURCE_LABELS } from "@/lib/constants";
import type { Concept } from "@/lib/types";

export function ConceptCard({
  concept,
  onDelete,
  onEdit,
}: {
  concept: Concept;
  onDelete?: (conceptId: string) => void;
  onEdit?: (concept: Concept) => void;
}) {
  return (
    <article className="rounded-card border border-line bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">{concept.name}</h3>
          <p className="mt-2 text-sm leading-6 text-neutral-600">{concept.description}</p>
        </div>
        <Badge tone="concept">{CONCEPT_LAYER_LABELS[concept.layer]}</Badge>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <Badge>{CONCEPT_SOURCE_LABELS[concept.source]}</Badge>
          {typeof concept.confidence === "number" ? (
            <Badge>{Math.round(concept.confidence * 100)}%</Badge>
          ) : null}
        </div>
        <div className="flex gap-2">
          {onEdit ? (
            <Button size="sm" variant="secondary" onClick={() => onEdit(concept)}>
              编辑
            </Button>
          ) : null}
          {onDelete ? (
            <Button size="sm" variant="ghost" onClick={() => onDelete(concept.id)}>
              删除
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}

