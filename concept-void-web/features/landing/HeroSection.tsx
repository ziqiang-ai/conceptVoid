import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="border-b border-line bg-[radial-gradient(circle_at_20%_10%,rgba(47,111,159,0.12),transparent_35%),linear-gradient(135deg,#fbfaf7,#f1ece1)]">
      <div className="mx-auto grid min-h-[520px] max-w-6xl content-center px-4 py-16">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-concept">Concept Void MVP</p>
          <h1 className="mt-4 text-5xl font-semibold leading-tight tracking-normal sm:text-6xl">
            概念棱镜
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-700">
            输入你的产品方案、论文框架或研究问题，系统帮你发现关键认知空洞、缺失概念和下一步补全路径。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/new">开始空洞诊断</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="#example">查看示例</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

