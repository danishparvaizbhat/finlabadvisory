import type { ReactNode } from "react";

/** A note for the site owner. Shows in development only, never in production. */
export function Todo({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV === "production") return null;
  return (
    <p className="mt-4 border-2 border-dashed border-error bg-surface px-3 py-2 text-base text-error">
      <strong>TODO:</strong> {children}
    </p>
  );
}
