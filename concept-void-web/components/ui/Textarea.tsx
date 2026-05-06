import type { TextareaHTMLAttributes } from "react";

export function Textarea({ className = "", ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={`min-h-32 w-full resize-y rounded-card border border-line bg-white px-3 py-3 text-sm outline-none transition placeholder:text-neutral-400 focus:border-concept focus:ring-4 focus:ring-blue-100 ${className}`}
      {...props}
    />
  );
}

