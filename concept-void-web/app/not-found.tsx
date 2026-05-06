import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { PageShell } from "@/components/layout/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <div className="mx-auto max-w-xl py-24 text-center">
        <p className="text-sm font-medium text-void">404</p>
        <h1 className="mt-3 text-3xl font-semibold">没有找到这个页面</h1>
        <p className="mt-4 text-neutral-600">可能是诊断链接已失效，或项目还没有创建。</p>
        <div className="mt-8">
          <Button asChild>
            <Link href="/new">开始一次新诊断</Link>
          </Button>
        </div>
      </div>
    </PageShell>
  );
}

