import type { HTMLAttributes } from "react";

type BadgeTone = "neutral" | "concept" | "void" | "candidate" | "accepted";

const toneClasses: Record<BadgeTone, string> = {
  neutral: "bg-neutral-100 text-neutral-700",
  concept: "bg-blue-50 text-concept",
  void: "bg-orange-50 text-void",
  candidate: "bg-violet-50 text-candidate",
  accepted: "bg-emerald-50 text-accepted",
};

export function Badge({
  tone = "neutral",
  className = "",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${toneClasses[tone]} ${className}`}
      {...props}
    />
  );
}

