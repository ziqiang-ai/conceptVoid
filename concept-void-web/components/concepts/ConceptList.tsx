"use client";

import { ConceptCard } from "@/components/concepts/ConceptCard";
import type { Concept } from "@/lib/types";

export function ConceptList({
  concepts,
  onDelete,
  onEdit,
}: {
  concepts: Concept[];
  onDelete?: (conceptId: string) => void;
  onEdit?: (concept: Concept) => void;
}) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {concepts.map((concept) => (
        <ConceptCard key={concept.id} concept={concept} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </div>
  );
}

