import type { ReactNode } from "react";

export function PageShell({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return <main className={`mx-auto w-full ${wide ? "max-w-7xl" : "max-w-6xl"} px-4 py-8`}>{children}</main>;
}

