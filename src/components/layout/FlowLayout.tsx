import type { ReactNode } from "react";

export function FlowLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-cream py-10">
      <div className="container-narrow animate-fade-in">{children}</div>
    </div>
  );
}
