"use client";

import { CandidateCard } from "@/components/candidates/CandidateCard";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { VoidTypeBadge } from "@/components/voids/VoidTypeBadge";
import type { Candidate, ConceptVoid } from "@/lib/types";

export function VoidDetailPanel({
  item,
  onCandidateAction,
}: {
  item: ConceptVoid;
  onCandidateAction: (candidate: Candidate, action: "accept" | "reject") => void;
}) {
  return (
    <aside className="grid gap-4">
      <Card>
        <div className="flex flex-wrap items-center gap-2">
          <VoidTypeBadge type={item.voidType} />
          <Badge>重要性 {item.severity}/5</Badge>
        </div>
        <h2 className="mt-4 text-xl font-semibold leading-8">{item.title}</h2>
        <p className="mt-4 text-sm leading-7 text-neutral-700">{item.explanation}</p>
        {item.consequenceIfMissing ? (
          <p className="mt-4 rounded-card bg-orange-50 p-3 text-sm leading-6 text-void">
            {item.consequenceIfMissing}
          </p>
        ) : null}
      </Card>
      <div className="grid gap-3">
        <h3 className="text-sm font-semibold text-neutral-700">推荐补全概念</h3>
        {item.candidates.map((candidate) => (
          <CandidateCard
            key={candidate.id}
            candidate={candidate}
            onAccept={() => onCandidateAction(candidate, "accept")}
            onReject={() => onCandidateAction(candidate, "reject")}
          />
        ))}
      </div>
    </aside>
  );
}

