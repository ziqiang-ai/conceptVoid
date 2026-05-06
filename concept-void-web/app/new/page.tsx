import { PageShell } from "@/components/layout/PageShell";
import { ProgressIndicator } from "@/components/layout/ProgressIndicator";
import { NewProjectClient } from "@/features/project/NewProjectClient";

export default function NewProjectPage() {
  return (
    <PageShell>
      <ProgressIndicator currentStep="input" />
      <NewProjectClient />
    </PageShell>
  );
}

