import type { ReactNode } from "react";

/** Pink badge, used only for "Live" and "Closing soon". */
export function LiveBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-live px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-live-fg">
      <span className="size-1.5 rounded-full bg-live-fg motion-safe:animate-pulse" aria-hidden="true" />
      {children}
    </span>
  );
}
