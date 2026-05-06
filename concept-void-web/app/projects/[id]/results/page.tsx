import { PageShell } from "@/components/layout/PageShell";
import { ProgressIndicator } from "@/components/layout/ProgressIndicator";
import { DiagnosisResultsClient } from "@/features/results/DiagnosisResultsClient";

export default function ResultsPage({ params }: { params: { id: string } }) {
  return (
    <PageShell wide>
      <ProgressIndicator currentStep="results" />
      <DiagnosisResultsClient projectId={params.id} />
    </PageShell>
  );
}

