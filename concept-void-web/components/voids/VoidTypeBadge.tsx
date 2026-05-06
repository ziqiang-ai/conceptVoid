import { Badge } from "@/components/ui/Badge";
import { VOID_TYPE_LABELS } from "@/lib/constants";
import type { VoidType } from "@/lib/types";

export function VoidTypeBadge({ type }: { type: VoidType }) {
  return <Badge tone="void">{VOID_TYPE_LABELS[type]}</Badge>;
}

