import type { InputHTMLAttributes } from "react";

export function Input({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`h-11 w-full rounded-card border border-line bg-white px-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-concept focus:ring-4 focus:ring-blue-100 ${className}`}
      {...props}
    />
  );
}

