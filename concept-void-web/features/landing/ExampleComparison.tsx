import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export function ExampleComparison() {
  return (
    <section id="example" className="grid gap-4">
      <Card>
        <Badge tone="concept">输入</Badge>
        <p className="mt-4 text-sm leading-7 text-neutral-700">
          我想做一个 AI 教育产品，目标用户是成人学习者。已有概念包括课程内容、AI 助教、订阅制、社群运营和 SEO 增长。
        </p>
      </Card>
      <Card>
        <Badge tone="void">输出</Badge>
        <h2 className="mt-4 text-xl font-semibold">课程内容与 AI 助教之间缺少学习效果反馈闭环</h2>
        <p className="mt-3 text-sm leading-7 text-neutral-700">
          当前方案说明了提供什么内容和谁来辅助，但没有说明系统如何判断学习是否有效，以及如何基于结果调整下一步学习路径。
        </p>
      </Card>
    </section>
  );
}

