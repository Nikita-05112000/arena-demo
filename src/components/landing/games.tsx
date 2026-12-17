import { Gamepad2 } from "lucide-react";
import { Reveal } from "@/components/landing/reveal";
import { RichTitle } from "@/components/landing/rich-title";
import { SectionHeading } from "@/components/landing/section-heading";
import type { Content } from "@/lib/content/schema";

// TODO(photos): add real event photos per game (public/games/*.webp) and render them with next/image.
// Game publishers' logos need permission, so the tiles use text only for now.
const ACCENTS: Record<Content["games"]["items"][number]["accent"], { bg: string; text: string }> = {
  violet: { bg: "from-violet/24", text: "text-lavender" },
  cyan: { bg: "from-cyan/20", text: "text-cyan" },
  fuchsia: { bg: "from-fuchsia/22", text: "text-fuchsia" },
  indigo: { bg: "from-indigo/20", text: "text-lavender" },
};

export function Games({ games }: { games: Content["games"] }) {
  return (
    <section id="games" aria-labelledby="games-title" className="px-4 py-14 sm:px-6 lg:px-8 sm:py-16">
      <div className="mx-auto max-w-site">
        <SectionHeading
          id="games-title"
          label={games.label}
          title={<RichTitle value={games.title} />}
          intro={games.intro}
        />
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {games.items.map((g, i) => {
            const accent = ACCENTS[g.accent];
            return (
              <li key={i}>
                <Reveal className="h-full">
                  <div className="spotlight tilt group relative flex min-h-36 flex-col justify-between overflow-hidden rounded-2xl border border-line glass-surface p-4 transition duration-300 hover:-translate-y-1 hover:border-lavender/40 hover:shadow-glow motion-reduce:hover:translate-y-0 sm:min-h-40 sm:p-5">
                    <div
                      className={`absolute inset-0 bg-linear-to-br ${accent.bg} via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100`}
                      aria-hidden="true"
                    />
                    <span
                      className="pointer-events-none absolute -bottom-6 -right-2 select-none font-heading text-8xl font-bold text-fg/[0.04]"
                      aria-hidden="true"
                    >
                      {g.name}
                    </span>
                    <div className="relative flex items-center justify-between">
                      <span />
                      <Gamepad2
                        className={`size-6 ${accent.text} transition-transform group-hover:scale-110 motion-reduce:transition-none`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="relative">
                      <h3 className="text-2xl font-bold sm:text-3xl">{g.name}</h3>
                      <p className="mt-1 text-sm text-muted">{g.full}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
