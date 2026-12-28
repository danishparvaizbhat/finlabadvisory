import type { ReactNode } from "react";

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="shell pt-14 pb-12 md:pt-24 md:pb-16">
      <h1 className="max-w-4xl text-display">{title}</h1>
      {children ? <div className="mt-6 max-w-2xl text-xl">{children}</div> : null}
    </div>
  );
}
