import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";
import { RichTitle } from "@/components/landing/rich-title";
import { buttonVariants } from "@/components/ui/button";
import type { Content } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

export function EventSteps({ events }: { events: Content["events"] }) {
  return (
    <Reveal className="mt-12 grid items-center gap-8 rounded-3xl border border-line bg-linear-to-br from-violet/15 via-surface to-cyan/10 p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <h3 className="text-2xl font-bold sm:text-3xl">
          <RichTitle value={events.stepsTitle} />
        </h3>
        {events.stepsIntro ? <p className="mt-3 text-muted">{events.stepsIntro}</p> : null}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={events.stepsPrimary.href} className={cn(buttonVariants(), "min-h-12 px-6")}>
            {events.stepsPrimary.label} <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
          <a href={events.stepsSecondary.href} className={cn(buttonVariants({ variant: "outline" }), "min-h-12 px-6")}>
            {events.stepsSecondary.label}
          </a>
        </div>
      </div>
      <ol className="grid gap-3">
        {events.steps.map((s, i) => (
          <li key={i} className="flex gap-4 rounded-2xl border border-line bg-page/70 p-4 sm:p-5">
            <span
              className="h-fit rounded-lg border border-lavender/40 px-2 py-0.5 font-mono text-sm text-lavender"
              aria-hidden="true"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <p className="font-heading text-lg font-semibold">{s.title}</p>
              <p className="text-sm text-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
