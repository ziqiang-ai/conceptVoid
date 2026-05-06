"use client";

import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { CONCEPT_LAYER_LABELS } from "@/lib/constants";
import type { Concept, ConceptLayer } from "@/lib/types";

const layers = Object.keys(CONCEPT_LAYER_LABELS) as ConceptLayer[];

export function ConceptEditor({
  value,
  onChange,
}: {
  value: Concept;
  onChange: (concept: Concept) => void;
}) {
  return (
    <div className="grid gap-3">
      <Input value={value.name} onChange={(event) => onChange({ ...value, name: event.target.value })} />
      <Textarea
        value={value.description}
        onChange={(event) => onChange({ ...value, description: event.target.value })}
      />
      <Select
        value={value.layer}
        onChange={(event) => onChange({ ...value, layer: event.target.value as ConceptLayer })}
      >
        {layers.map((layer) => (
          <option key={layer} value={layer}>
            {CONCEPT_LAYER_LABELS[layer]}
          </option>
        ))}
      </Select>
    </div>
  );
}

