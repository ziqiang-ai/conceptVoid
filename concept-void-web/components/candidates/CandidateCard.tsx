"use client";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Candidate } from "@/lib/types";

export function CandidateCard({
  candidate,
  onAccept,
  onReject,
}: {
  candidate: Candidate;
  onAccept: () => void;
  onReject: () => void;
}) {
  const accepted = candidate.status === "accepted";
  const rejected = candidate.status === "rejected";

  return (
    <article className="rounded-card border border-line bg-white p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="font-semibold">{candidate.name}</h4>
          <p className="mt-2 text-sm leading-6 text-neutral-600">{candidate.description}</p>
        </div>
        <Badge tone={accepted ? "accepted" : "candidate"}>{accepted ? "已接受" : rejected ? "已忽略" : "候选"}</Badge>
      </div>
      <p className="mt-3 text-sm leading-6 text-neutral-700">{candidate.whyNeeded}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {candidate.connectsTo.map((name) => (
          <Badge key={name} tone="concept">
            {name}
          </Badge>
        ))}
      </div>
      <p className="mt-3 rounded-card bg-neutral-50 p-3 text-sm leading-6 text-neutral-700">
        {candidate.actionSuggestion}
      </p>
      {!accepted && !rejected ? (
        <div className="mt-4 flex gap-2">
          <Button size="sm" onClick={onAccept}>
            接受
          </Button>
          <Button size="sm" variant="ghost" onClick={onReject}>
            忽略
          </Button>
        </div>
      ) : null}
    </article>
  );
}

