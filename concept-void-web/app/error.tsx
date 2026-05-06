"use client";

import { ErrorPanel } from "@/components/states/ErrorPanel";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <ErrorPanel
      title="页面暂时不可用"
      description="刷新或重试后通常可以继续。"
      actionLabel="重试"
      onAction={reset}
    />
  );
}

