"use client";

import { Button } from "@/components/ui/Button";

export function ErrorPanel({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="mx-auto max-w-xl py-20 text-center">
      <p className="text-sm font-medium text-void">Error</p>
      <h1 className="mt-3 text-2xl font-semibold">{title}</h1>
      {description ? <p className="mt-3 text-neutral-600">{description}</p> : null}
      {actionLabel && onAction ? (
        <div className="mt-6">
          <Button onClick={onAction}>{actionLabel}</Button>
        </div>
      ) : null}
    </div>
  );
}

