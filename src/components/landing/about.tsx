import { ArrowUpRight } from "lucide-react";
import { ContentIcon } from "@/components/landing/content-icon";
import { CountUp } from "@/components/landing/count-up";
import { Reveal } from "@/components/landing/reveal";
import { RichTitle } from "@/components/landing/rich-title";
import { SectionLabel } from "@/components/landing/section-heading";
import { buttonVariants } from "@/components/ui/button";
import type { Content } from "@/lib/content/schema";
import { visibleMembers } from "@/lib/team";
import { cn } from "@/lib/utils";

const OFFER_TITLES = [
  "Esports Tournaments",
  "Online Gaming",
  "Hackathons",
  "Technology Fests",
  "Workshops",
  "Seminars & Webinars",
  "Online & On-Ground",
];

export function About({
  about,
  intro,
  team,
}: {
  about: Content["about"];
  intro: Content["intro"];
  team: Content["team"];
}) {
  const members = visibleMembers(team);
  const teams = new Set(members.map((member) => member.group)).size;
  const vision = intro.points.find((point) => point.title === "Our Vision");
  const purpose = intro.points.find((point) => point.title === "Our Purpose");
  const community = intro.points.find((point) => point.title === "Community & Collaboration");
  const offerings = OFFER_TITLES.flatMap((title) => {
    const point = intro.points.find((item) => item.title === title);
    return point ? [point] : [];
  });

  return (
    <section id="about" aria-labelledby="about-title" className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-site">
        <Reveal className="mb-9 max-w-5xl">
          <SectionLabel>{about.label}</SectionLabel>
          <h2 id="about-title" className="mt-3 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            <RichTitle value={about.title} />
          </h2>
          <p className="mt-5 max-w-5xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {intro.intro}
          </p>
        </Reveal>

        <div className="grid items-stretch gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal className="h-full">
            <div className="h-full rounded-3xl border border-line glass-surface p-6 sm:p-8">
              <SectionLabel>About SYS-Arena</SectionLabel>
              <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">Who We Are</h3>
              <p className="mt-4 whitespace-pre-line text-sm leading-6 text-muted sm:text-base sm:leading-7">
                {about.body}
              </p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-3">
                {about.pillars.map(({ icon, title, text }) => (
                  <li key={title} className="rounded-2xl border border-line bg-page/70 p-4">
                    <span className="grid size-10 place-items-center rounded-xl bg-violet/15 text-lavender">
                      <ContentIcon name={icon} className="size-5" />
                    </span>
                    <h4 className="mt-3 font-heading font-semibold">{title}</h4>
                    <p className="mt-1 text-sm leading-5 text-muted">{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <div className="grid gap-5">
            <Reveal>
              <div className="overflow-hidden rounded-3xl border border-line bg-deep">
                <div className="bg-grid relative flex h-28 items-center justify-center sm:h-32">
                  <span className="brand-mark-icon brand-mark-large" aria-hidden="true" />
                </div>
                <dl className="grid grid-cols-3 border-t border-line">
                  {[
                    { label: "Team Members", value: <CountUp value={members.length} /> },
                    { label: "Teams", value: <CountUp value={teams} /> },
                    { label: "Founded", value: about.founded },
                  ].map(({ label, value }) => (
                    <div key={label} className="border-line p-3 text-center not-last:border-r sm:p-4">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-muted sm:text-xs">{label}</dt>
                      <dd className="mt-1 font-heading text-2xl font-bold text-gradient sm:text-3xl">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>

            <div className="grid gap-3 sm:grid-cols-2">
              {[vision, purpose, community].filter((point) => point !== undefined).map((point, index) => (
                <Reveal key={point.title} className={index === 2 ? "sm:col-span-2" : ""}>
                  <article className="h-full rounded-2xl border border-line glass-surface p-5">
                    <div className="flex items-center gap-3">
                      <span className="grid size-9 place-items-center rounded-lg border border-lavender/30 bg-violet/15 text-lavender">
                        <ContentIcon name={point.icon} className="size-5" />
                      </span>
                      <h3 className="font-heading text-lg font-semibold">{point.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-muted">{point.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <SectionLabel>Play, build and learn</SectionLabel>
              <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">What We Offer</h3>
            </div>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {offerings.map(({ icon, title, text }) => (
              <li key={title} className="flex min-h-28 items-start gap-3 rounded-2xl border border-line glass-surface p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-cyan/10 text-cyan">
                  <ContentIcon name={icon} className="size-5" />
                </span>
                <span>
                  <span className="block font-heading font-semibold">{title}</span>
                  <span className="mt-1 block text-sm leading-5 text-muted">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <Reveal className="mt-8 flex flex-col items-start justify-between gap-5 rounded-3xl border border-lavender/20 bg-linear-to-r from-violet/15 via-surface to-cyan/10 p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-2xl font-bold sm:text-3xl">Be part of the arena.</h3>
            <p className="mt-2 text-muted">Find your next event and join the community.</p>
          </div>
          <a href={intro.cta.href} className={cn(buttonVariants(), "min-h-12 shrink-0 px-6")}>
            See Upcoming Events <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
