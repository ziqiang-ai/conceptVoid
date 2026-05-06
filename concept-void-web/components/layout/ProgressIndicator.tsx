import { STEPS } from "@/lib/constants";
import type { DiagnosisStep } from "@/lib/types";

export function ProgressIndicator({ currentStep }: { currentStep: DiagnosisStep }) {
  const currentIndex = STEPS.findIndex((step) => step.id === currentStep);

  return (
    <ol className="mb-8 grid gap-2 rounded-card border border-line bg-white p-2 text-sm sm:grid-cols-4">
      {STEPS.map((step, index) => {
        const active = index === currentIndex;
        const done = index < currentIndex;
        return (
          <li
            key={step.id}
            className={[
              "flex items-center gap-2 rounded-card px-3 py-2",
              active ? "bg-ink text-white" : done ? "bg-emerald-50 text-accepted" : "text-neutral-500",
            ].join(" ")}
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs">
              {index + 1}
            </span>
            <span className="truncate">{step.label}</span>
          </li>
        );
      })}
    </ol>
  );
}

