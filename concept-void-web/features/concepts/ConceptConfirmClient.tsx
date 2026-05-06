"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ConceptList } from "@/components/concepts/ConceptList";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { mockConcepts, mockProject } from "@/lib/mock-data";
import type { Concept } from "@/lib/types";

export function ConceptConfirmClient({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [concepts, setConcepts] = useState<Concept[]>(mockConcepts);
  const [draftName, setDraftName] = useState("");
  const [draftDescription, setDraftDescription] = useState("");

  function addConcept() {
    if (!draftName.trim()) return;
    setConcepts((items) => [
      ...items,
      {
        id: `user-${Date.now()}`,
        name: draftName.trim(),
        description: draftDescription.trim() || "用户补充的概念。",
        source: "user_added",
        layer: "unknown",
        status: "confirmed",
      },
    ]);
    setDraftName("");
    setDraftDescription("");
  }

  function deleteConcept(conceptId: string) {
    setConcepts((items) => items.filter((concept) => concept.id !== conceptId));
  }

  function editConcept(next: Concept) {
    setConcepts((items) =>
      items.map((concept) => (concept.id === next.id ? { ...concept, name: `${concept.name}*` } : concept)),
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <section>
        <div className="mb-5">
          <p className="text-sm text-neutral-500">项目 {projectId}</p>
          <h1 className="mt-2 text-2xl font-semibold">确认进入诊断的概念</h1>
          <p className="mt-2 text-sm leading-6 text-neutral-600">{mockProject.initialObservation}</p>
        </div>
        <ConceptList concepts={concepts} onDelete={deleteConcept} onEdit={editConcept} />
        <div className="mt-6">
          <Button onClick={() => router.push(`/projects/${projectId}/results`)}>
            检测认知空洞
          </Button>
        </div>
      </section>
      <Card>
        <h2 className="font-semibold">新增概念</h2>
        <div className="mt-4 grid gap-3">
          <Input value={draftName} onChange={(event) => setDraftName(event.target.value)} placeholder="概念名称" />
          <Textarea
            value={draftDescription}
            onChange={(event) => setDraftDescription(event.target.value)}
            placeholder="这个概念是什么意思"
          />
          <Button type="button" variant="secondary" onClick={addConcept}>
            添加概念
          </Button>
        </div>
      </Card>
    </div>
  );
}

