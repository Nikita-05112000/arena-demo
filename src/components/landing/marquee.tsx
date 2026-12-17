import { Sparkle } from "lucide-react";
import type { Content } from "@/lib/content/schema";

/** Slow scrolling strip of what we run; animation is disabled for reduced-motion preferences. */
export function Marquee({ marquee }: { marquee: Content["marquee"] }) {
  const ITEMS = marquee.items;
  if (ITEMS.length === 0) return null;
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-8 pr-8"
    >
      {ITEMS.map((item, i) => (
        <li key={i} className="flex items-center gap-8 whitespace-nowrap">
          <span className="font-heading text-lg font-semibold text-fg/90 sm:text-xl">{item}</span>
          <Sparkle className="size-4 text-lavender" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="What we run" className="overflow-hidden border-y border-line bg-surface/60 py-5 backdrop-blur-md">
      <div className="flex w-max motion-safe:animate-[marquee_45s_linear_infinite] hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
        {row(false)}
        <div className="flex">{row(true)}</div>
      </div>
    </section>
  );
}
