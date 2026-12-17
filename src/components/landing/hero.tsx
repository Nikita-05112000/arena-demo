"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ContentIcon } from "@/components/landing/content-icon";
import { Countdown } from "@/components/landing/countdown";
import { HeroScene } from "@/components/landing/hero-scene";
import { LiveBadge } from "@/components/landing/live-badge";
import { RichTitle } from "@/components/landing/rich-title";
import { buttonVariants } from "@/components/ui/button";
import type { Content } from "@/lib/content/schema";
import { formatEventDate, type LandingEvent } from "@/lib/landing-data";
import { cn } from "@/lib/utils";

/** `next` is the next open event from the event site, or undefined when nothing is open. */
export function Hero({ hero, next }: { hero: Content["hero"]; next?: LandingEvent }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const reveal = gsap.utils.toArray<HTMLElement>("[data-hero-reveal]");
      gsap.set(reveal, { y: 18, opacity: 0 });
      gsap.to(reveal, {
        y: 0,
        opacity: 1,
        duration: 0.75,
        stagger: 0.09,
        ease: "power3.out",
      });
      gsap.fromTo(
        "[data-hero-logo]",
        { opacity: 0, scale: 0.92, x: 24 },
        { opacity: 1, scale: 1, x: 0, duration: 1, delay: 0.12, ease: "power3.out" },
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="home" aria-labelledby="hero-title" className="relative min-h-[calc(100svh-4rem)] overflow-hidden bg-deep sm:min-h-[calc(100svh-4rem)]">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-40 -top-40 size-[32rem] rounded-full bg-violet/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 top-20 size-[28rem] rounded-full bg-cyan/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-site flex-col px-4 py-8 sm:px-6 sm:py-10 lg:min-h-[calc(100svh-4rem)] lg:px-8 lg:py-5">
        <div className="grid flex-1 items-center gap-4 lg:grid-cols-[minmax(0,1.08fr)_minmax(320px,.92fr)]">
          <div className="max-w-2xl">
            {next && hero.badge ? (
              <div data-hero-reveal><LiveBadge>{hero.badge}</LiveBadge></div>
            ) : null}
            <h1 id="hero-title" data-hero-reveal className="mt-2 text-5xl font-bold leading-[1.04] sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
              <RichTitle value={hero.title} />
            </h1>
            <p data-hero-reveal className="mt-3 text-lg font-semibold text-gradient sm:text-xl lg:text-2xl">
              Where Technology Meets Competitive Gaming
            </p>
            <p data-hero-reveal className="mt-3 max-w-xl text-sm leading-6 text-muted sm:text-base">
              {hero.intro.replace("Where Technology Meets Competitive Gaming. ", "")}
            </p>
            <div data-hero-reveal className="mt-5 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href={hero.primary.href}
            className={cn(
              buttonVariants(),
              "min-h-12 px-7 text-base hover:-translate-y-0.5 hover:shadow-glow motion-reduce:transform-none motion-reduce:transition-none",
            )}
          >
            {hero.primary.label} <ArrowRight className="size-4" aria-hidden="true" />
          </a>
          <a
            href={hero.secondary.href}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "min-h-12 px-7 text-base hover:-translate-y-0.5 hover:border-lavender/60 hover:bg-lavender/10 hover:text-fg motion-reduce:transform-none motion-reduce:transition-none",
            )}
          >
            {hero.secondary.label}
          </a>
            </div>
            {next ? (
          <a
            href={next.href}
            data-hero-reveal
            className="group mt-5 inline-flex max-w-full items-center gap-3 rounded-full border border-line bg-surface/70 py-1.5 pl-1.5 pr-4 text-sm backdrop-blur transition-colors hover:border-lavender/50"
          >
            <span className="rounded-full bg-violet/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-lavender">
              Next up
            </span>
            <span className="min-w-0 truncate font-medium">{next.title}</span>
            <span className="shrink-0 text-muted">
              starts{" "}
              <span className="font-mono text-fg">
                <Countdown to={next.startsAt} prefix="in " fallback={`on ${formatEventDate(next.startsAt)}`} done="now" />
              </span>
            </span>
            <ArrowRight
              className="size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </a>
            ) : null}
            <ul data-hero-reveal className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          {hero.facts.map((f) => (
            <li key={f.text} className="flex items-center gap-2">
              <ContentIcon name={f.icon} className="size-4 text-cyan" />
              {f.text}
            </li>
          ))}
            </ul>
          </div>
          <div data-hero-logo className="relative flex items-center justify-center">
            <div className="absolute size-[80%] rounded-full bg-violet/10 blur-3xl" aria-hidden="true" />
            <HeroScene />
          </div>
        </div>
        <ul data-hero-reveal aria-label="What we cover" className="flex flex-wrap justify-center gap-2 pb-1 pt-3 lg:pb-2">
          {hero.chips.map((c) => (
            <li
              key={c}
              className="rounded-lg border border-line bg-surface/60 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-muted"
            >
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
