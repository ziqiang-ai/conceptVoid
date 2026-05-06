import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/92 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-card bg-ink text-sm font-semibold text-white">
            CV
          </span>
          <span className="font-semibold tracking-normal">Concept Void</span>
        </Link>
        <nav className="flex items-center gap-2">
          <Button asChild variant="ghost" size="sm">
            <Link href="/">首页</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/new">开始诊断</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}

