"use client";

import { useEffect, useState } from "react";
import { formatCountdown, tickInterval } from "@/lib/countdown";

/**
 * Live "in 5h 20m" text. The server can't know the visitor's clock (and the page is cached
 * for minutes), so it renders `fallback` and the countdown takes over in the browser.
 */
export function Countdown({
  to, fallback, done, prefix = "",
}: { to: string; fallback: string; done: string; prefix?: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const t = Date.now();
      setNow(t);
      const left = new Date(to).getTime() - t;
      if (left > 0) timer = setTimeout(tick, tickInterval(left));
    };
    tick();
    return () => clearTimeout(timer);
  }, [to]);

  if (now === null) return <>{fallback}</>;
  const text = formatCountdown(new Date(to).getTime() - now);
  // Screen readers read it once rather than every tick.
  return <span aria-live="off">{text ? `${prefix}${text}` : done}</span>;
}
