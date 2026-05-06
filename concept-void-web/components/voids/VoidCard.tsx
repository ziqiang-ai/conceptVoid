"use client";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { VoidTypeBadge } from "@/components/voids/VoidTypeBadge";
import type { ConceptVoid } from "@/lib/types";

export function VoidCard({
  item,
  active,
  onSelect,
}: {
  item: ConceptVoid;
  active?: boolean;
  onSelect: (item: ConceptVoid) => void;
}) {
  return (
    <article
      className={[
        "rounded-card border bg-white p-4 transition",
        active ? "border-void shadow-md" : "border-line hover:border-orange-200",
      ].join(" ")}
    >
      <div className="flex items-center justify-between gap-3">
        <VoidTypeBadge type={item.voidType} />
        <Badge>重要性 {item.severity}/5</Badge>
      </div>
      <h3 className="mt-3 font-semibold leading-6">{item.title}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-6 text-neutral-600">{item.explanation}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {item.relatedConcepts.map((name) => (
          <Badge key={name} tone="concept">
            {name}
          </Badge>
        ))}
      </div>
      <Button className="mt-4 w-full" variant="secondary" size="sm" onClick={() => onSelect(item)}>
        查看详情
      </Button>
    </article>
  );
}

