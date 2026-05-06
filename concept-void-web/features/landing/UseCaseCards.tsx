import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const useCases = [
  ["产品方案诊断", "发现功能之间缺少的机制、角色和闭环。"],
  ["研究框架诊断", "识别论文或白皮书中缺少的桥梁概念。"],
  ["写作结构诊断", "把散乱概念整理成可解释的主线。"],
];

export function UseCaseCards() {
  return (
    <section className="grid gap-4">
      {useCases.map(([title, description]) => (
        <Card key={title}>
          <Badge tone="candidate">场景</Badge>
          <h2 className="mt-3 font-semibold">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-neutral-600">{description}</p>
        </Card>
      ))}
    </section>
  );
}

