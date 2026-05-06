import { PageShell } from "@/components/layout/PageShell";
import { ProgressIndicator } from "@/components/layout/ProgressIndicator";
import { ConceptConfirmClient } from "@/features/concepts/ConceptConfirmClient";

export default function ConceptsPage({ params }: { params: { id: string } }) {
  return (
    <PageShell>
      <ProgressIndicator currentStep="concepts" />
      <ConceptConfirmClient projectId={params.id} />
    </PageShell>
  );
}

