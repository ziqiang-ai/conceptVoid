import { Skeleton } from "@/components/ui/Skeleton";

export function LoadingPanel({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mx-auto max-w-xl py-20 text-center">
      <Skeleton className="mx-auto h-12 w-12 rounded-full" />
      <h1 className="mt-6 text-2xl font-semibold">{title}</h1>
      {description ? <p className="mt-3 text-neutral-600">{description}</p> : null}
    </div>
  );
}

