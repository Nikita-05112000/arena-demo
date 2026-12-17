import { ArrowUpRight } from "lucide-react";
import { ContentIcon } from "@/components/landing/content-icon";
import { Reveal } from "@/components/landing/reveal";
import { RichTitle } from "@/components/landing/rich-title";
import { SectionLabel } from "@/components/landing/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Content } from "@/lib/content/schema";
import { cn } from "@/lib/utils";

/** "What is SYS-Arena?": who we are, vision, purpose, what we offer and community, for first-time visitors. */
export function Intro({ intro }: { intro: Content["intro"] }) {
  const odd = intro.points.length % 2 === 1;
  return (
    <section id="what-is" aria-labelledby="what-is-title" className="px-4 py-20 sm:px-6 lg:px-8 sm:py-28">
      <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionLabel>{intro.label}</SectionLabel>
          <h2 id="what-is-title" className="mt-3 text-3xl font-bold sm:text-5xl">
            <RichTitle value={intro.title} />
          </h2>
          {intro.intro ? <p className="mt-5 text-lg text-muted">{intro.intro}</p> : null}
          <a href={intro.cta.href} className={cn(buttonVariants(), "mt-8 min-h-12 px-6")}>
            {intro.cta.label} <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </Reveal>

        <ul className="grid gap-5 sm:grid-cols-2">
          {intro.points.map((p, i) => (
            <li key={i} className={cn(odd && i === intro.points.length - 1 && "sm:col-span-2")}>
              <Reveal className="h-full">
                <Card className="h-full">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-lavender/30 bg-violet/15 text-lavender">
                      <ContentIcon name={p.icon} className="size-5" />
                    </span>
                    <h3 className="text-lg font-semibold">{p.title}</h3>
                  </div>
                  <p className="mt-3 text-muted">{p.text}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
