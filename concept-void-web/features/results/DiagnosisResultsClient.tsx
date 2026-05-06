"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { VoidCard } from "@/components/voids/VoidCard";
import { VoidDetailPanel } from "@/components/voids/VoidDetailPanel";
import { mockDiagnosis, mockVoids } from "@/lib/mock-data";
import type { Candidate, ConceptVoid } from "@/lib/types";

export function DiagnosisResultsClient({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [voids, setVoids] = useState<ConceptVoid[]>(mockVoids);
  const [selectedId, setSelectedId] = useState(mockVoids[0]?.id);
  const selected = useMemo(
    () => voids.find((item) => item.id === selectedId) ?? voids[0],
    [selectedId, voids],
  );

  function handleCandidateAction(candidate: Candidate, action: "accept" | "reject") {
    setVoids((items) =>
      items.map((item) => ({
        ...item,
        candidates: item.candidates.map((entry) =>
          entry.id === candidate.id
            ? { ...entry, status: action === "accept" ? "accepted" : "rejected" }
            : entry,
        ),
      })),
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[340px_1fr_420px]">
      <Card className="xl:sticky xl:top-24 xl:self-start">
        <h1 className="text-2xl font-semibold">诊断结果</h1>
        <p className="mt-3 text-sm leading-7 text-neutral-700">{mockDiagnosis.overallDiagnosis}</p>
        <Button className="mt-6 w-full" onClick={() => router.push(`/projects/${projectId}/report`)}>
          生成诊断报告
        </Button>
      </Card>
      <section className="grid gap-4">
        {voids.map((item) => (
          <VoidCard
            key={item.id}
            item={item}
            active={item.id === selected?.id}
            onSelect={(next) => setSelectedId(next.id)}
          />
        ))}
      </section>
      {selected ? <VoidDetailPanel item={selected} onCandidateAction={handleCandidateAction} /> : null}
    </div>
  );
}

