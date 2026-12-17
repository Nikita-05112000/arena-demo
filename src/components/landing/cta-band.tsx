import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";
import { RichTitle } from "@/components/landing/rich-title";
import { buttonVariants } from "@/components/ui/button";
import type { Content } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

export function CtaBand({ cta }: { cta: Content["cta"] }) {
  return (
    <section aria-labelledby="cta-title" className="px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
      <Reveal className="relative mx-auto mt-8 flex min-h-[360px] max-w-site flex-col items-center justify-center overflow-hidden rounded-3xl border border-line glass-surface px-6 py-14 text-center sm:mt-12 sm:px-12 sm:py-20">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-violet/16 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative w-full">
          <h2 id="cta-title" className="mx-auto max-w-2xl text-3xl font-bold sm:text-5xl">
            <RichTitle value={cta.title} />
          </h2>
          {cta.intro ? <p className="mx-auto mt-4 max-w-lg text-lg text-muted">{cta.intro}</p> : null}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={cta.primary.href} className={cn(buttonVariants(), "min-h-12 px-7 text-base")}>
              {cta.primary.label} <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href={cta.secondary.href} className={cn(buttonVariants({ variant: "outline" }), "min-h-12 px-7 text-base")}>
              {cta.secondary.label}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
