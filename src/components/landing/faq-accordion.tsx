"use client";

import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";

type Item = { question: string; answer: string };

/**
 * One answer open at a time (the first starts open). Closed answers are collapsed, not removed,
 * so every answer is in the HTML for search engines; the FAQ section also adds FAQPage data.
 */
export function FaqAccordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <ul className="grid gap-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${base}-q${i}`;
        const panelId = `${base}-a${i}`;
        return (
          <li
            key={i}
            className={cn(
              "spotlight relative overflow-hidden rounded-2xl border glass-surface transition-colors duration-300",
              isOpen ? "border-lavender/40 shadow-glow" : "border-line hover:border-lavender/30",
            )}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-semibold sm:px-6 sm:text-lg"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-cyan" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.question}
                </span>
                <span
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-lg border transition duration-300 motion-reduce:transition-none",
                    isOpen ? "rotate-45 border-lavender/50 bg-violet/15 text-lavender" : "border-line text-muted",
                  )}
                  aria-hidden="true"
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            {/* Animates height from 0 to its content's height with grid rows. */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden" inert={!isOpen}>
                <p className="px-5 pb-5 text-muted sm:px-6 sm:pl-[3.75rem]">{item.answer}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
