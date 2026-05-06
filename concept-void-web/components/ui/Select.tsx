import type { SelectHTMLAttributes } from "react";

export function Select({ className = "", ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={`h-11 w-full rounded-card border border-line bg-white px-3 text-sm outline-none transition focus:border-concept focus:ring-4 focus:ring-blue-100 ${className}`}
      {...props}
    />
  );
}

