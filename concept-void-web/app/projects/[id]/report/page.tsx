import { PageShell } from "@/components/layout/PageShell";
import { ProgressIndicator } from "@/components/layout/ProgressIndicator";
import { ReportPageClient } from "@/features/report/ReportPageClient";

export default function ReportPage({ params }: { params: { id: string } }) {
  return (
    <PageShell>
      <ProgressIndicator currentStep="report" />
      <ReportPageClient projectId={params.id} />
    </PageShell>
  );
}

