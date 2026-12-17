"use client";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Cpu,
  Crosshair,
  Flame,
  Gamepad2,
  MapPin,
  Timer,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ContentIcon } from "@/components/landing/content-icon";
import { Countdown } from "@/components/landing/countdown";
import { LiveBadge } from "@/components/landing/live-badge";
import { RichTitle } from "@/components/landing/rich-title";
import { SectionLabel } from "@/components/landing/section-heading";
import type { Content } from "@/lib/content/schema";
import {
  formatEventDate,
  GAME_LABELS,
  isClosingSoon,
  isRegistrationClosed,
  placesLabel,
  type Game,
  type LandingEvent,
} from "@/lib/landing-data";
import styles from "./events.module.css";

const GAME_ICONS: Record<Game, LucideIcon> = {
  cod: Crosshair,
  bgmi: Gamepad2,
  free_fire: Flame,
  valorant: Crosshair,
  other: Cpu,
};

function EventsTitle({ value }: { value: string }) {
  if (/\*[^*]+\*/.test(value)) return <RichTitle value={value} />;

  const title = value.trimEnd();
  const lastSpace = title.lastIndexOf(" ");
  return (
    <>
      {title.slice(0, lastSpace + 1)}
      <span className="text-gradient">{title.slice(lastSpace + 1)}</span>
    </>
  );
}

export function EventsExperience({
  events,
  copy,
  services,
}: {
  events: LandingEvent[];
  copy: Content["events"];
  services: Content["services"];
}) {
  const rootRef = useRef<HTMLElement>(null);
  const [selectedGame, setSelectedGame] = useState<Game | "all">("all");
  const categories = services.groups.find((group) => group.name.toLowerCase() === "events")?.items ?? [];
  const filters = useMemo(() => [...new Set(events.map((event) => event.game))], [events]);
  const visibleEvents = useMemo(
    () => events.filter((event) => selectedGame === "all" || event.game === selectedGame),
    [events, selectedGame],
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-reveal]",
        { y: 22, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" },
      );
      gsap.fromTo(
        "[data-section-reveal]",
        { y: 18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.07, delay: 0.3, ease: "power3.out" },
      );
      gsap.to("[data-float]", {
        y: -12,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        stagger: 0.7,
        ease: "sine.inOut",
      });
    }, root);

    return () => context.revert();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = rootRef.current?.querySelectorAll<HTMLElement>("[data-event-card]");
    if (!cards) return;

    const listeners = [...cards].map((card) => {
      const onEnter = () => gsap.to(card, { y: -5, duration: 0.24, ease: "power2.out" });
      const onLeave = () => gsap.to(card, { y: 0, duration: 0.35, ease: "power2.out" });
      card.addEventListener("pointerenter", onEnter);
      card.addEventListener("pointerleave", onLeave);
      return { card, onEnter, onLeave };
    });

    return () => {
      listeners.forEach(({ card, onEnter, onLeave }) => {
        card.removeEventListener("pointerenter", onEnter);
        card.removeEventListener("pointerleave", onLeave);
        gsap.killTweensOf(card);
      });
    };
  }, [visibleEvents]);

  return (
    <section ref={rootRef} className={styles.experience} aria-labelledby="events-title">
      <div className={styles.atmosphere} aria-hidden="true">
        <span className={`${styles.orb} ${styles.orbOne}`} data-float />
        <span className={`${styles.orb} ${styles.orbTwo}`} data-float />
        <span className={styles.orbit} />
      </div>

      <div className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow} data-hero-reveal>
            <span className={styles.eyebrowDot} />
            <SectionLabel>{copy.label}</SectionLabel>
            <span className={styles.eyebrowDivider} />
            <span className={styles.eyebrowMeta}>SYS-ARENA / EVENT CALENDAR</span>
          </div>
          <h1 id="events-title" className={styles.heroTitle} data-hero-reveal>
            <EventsTitle value={copy.title} />
          </h1>
          <p className={styles.heroIntro} data-hero-reveal>{copy.intro}</p>
          <div className={styles.heroActions} data-hero-reveal>
            <a href="#upcoming-events" className={styles.primaryButton}>
              Explore events <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href={copy.stepsSecondary.href} className={styles.secondaryButton}>
              My registrations <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <a href="#event-categories" className={styles.scrollCue} data-hero-reveal>
            <span>Discover the arena</span>
            <ArrowDown size={14} aria-hidden="true" />
          </a>
        </div>
        <div className={styles.heroArtwork} aria-hidden="true" data-hero-reveal>
          <div className={styles.artHalo} />
          <div className={styles.artRing} />
          <div className={styles.artRingInner} />
          <div className={styles.artCore}>
            <Gamepad2 size={54} strokeWidth={1.2} />
          </div>
          <span className={styles.artNode} />
          <span className={styles.artCaption}>COMPETE / CREATE / CONNECT</span>
        </div>
      </div>

      {categories.length > 0 ? (
        <div id="event-categories" className={styles.categorySection}>
          <div className={styles.categoryHeading} data-section-reveal>
            <SectionLabel>BUILT FOR EVERY KIND OF PLAYER</SectionLabel>
            <span>{categories.length.toString().padStart(2, "0")} WAYS TO ENTER THE ARENA</span>
          </div>
          <ul className={styles.categoryGrid}>
            {categories.map(({ icon, title, text }) => (
              <li key={title} className={styles.categoryCard} data-section-reveal>
                <span className={styles.categoryIcon}>
                  <ContentIcon name={icon} className="size-5" />
                </span>
                <h2>{title}</h2>
                <p>{text}</p>
                <span className={styles.categoryRule} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div id="upcoming-events" className={styles.eventsSection}>
        <div className={styles.eventsHeading} data-section-reveal>
          <div>
            <SectionLabel>Register for an event</SectionLabel>
            <h2>Upcoming Events</h2>
            <p>Find your next match, tournament, or creative challenge.</p>
          </div>
          <div className={styles.eventLinks}>
            <a href={copy.stepsPrimary.href} className={styles.secondaryButton}>
              Browse events <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href={copy.stepsSecondary.href} className={styles.textLink}>
              My registrations <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={styles.filters} role="group" aria-label="Filter events by game" data-section-reveal>
          <button
            type="button"
            className={`${styles.filter} ${selectedGame === "all" ? styles.filterActive : ""}`}
            aria-pressed={selectedGame === "all"}
            onClick={() => setSelectedGame("all")}
          >
            All events
          </button>
          {filters.map((game) => (
            <button
              type="button"
              key={game}
              className={`${styles.filter} ${selectedGame === game ? styles.filterActive : ""}`}
              aria-pressed={selectedGame === game}
              onClick={() => setSelectedGame(game)}
            >
              {GAME_LABELS[game]}
            </button>
          ))}
          <span className={styles.eventCount}>
            {visibleEvents.length.toString().padStart(2, "0")} EVENTS
          </span>
        </div>

        {visibleEvents.length === 0 ? (
          <p className={styles.emptyState} role="status">
            {events.length === 0 ? copy.empty : "No upcoming events in this category."}
          </p>
        ) : (
          <ul className={styles.eventGrid}>
            {visibleEvents.map((event) => {
              const GameIcon = GAME_ICONS[event.game];
              return (
                <li key={event.id} className={styles.eventCard} data-event-card data-section-reveal>
                  <div className={styles.eventVisual} data-game={event.game} aria-hidden="true">
                    <span className={styles.visualGrid} />
                    <span className={styles.visualOrbit} />
                    <span className={styles.visualIcon}><GameIcon size={34} strokeWidth={1.35} /></span>
                    <span className={styles.visualCode}>{GAME_LABELS[event.game]} / SYS-A</span>
                  </div>
                  <div className={styles.eventBody}>
                    <div className={styles.eventMeta}>
                      <span className={styles.gameLabel}>{GAME_LABELS[event.game]}</span>
                      {isClosingSoon(event.closesAt) ? <LiveBadge>Closing soon</LiveBadge> : null}
                    </div>
                    <h3>
                      <a href={event.href}>{event.title}</a>
                    </h3>
                    <dl className={styles.details}>
                      <div>
                        <dt className="sr-only">Date</dt>
                        <CalendarDays size={15} aria-hidden="true" />
                        <dd>{formatEventDate(event.startsAt)} IST</dd>
                      </div>
                      <div>
                        <dt className="sr-only">Mode</dt>
                        <MapPin size={15} aria-hidden="true" />
                        <dd>{event.mode}</dd>
                      </div>
                      <div>
                        <dt className="sr-only">Seats left</dt>
                        <Users size={15} aria-hidden="true" />
                        <dd>{placesLabel(event.seatsLeft, event.unit)}</dd>
                      </div>
                      <div>
                        <dt className="sr-only">Registration closes</dt>
                        <Timer size={15} aria-hidden="true" />
                        <dd>
                          <Countdown
                            to={event.closesAt}
                            prefix="Registration closes in "
                            fallback={`Registration closes ${formatEventDate(event.closesAt)} IST`}
                            done="Registration closed"
                          />
                        </dd>
                      </div>
                    </dl>
                    <a href={event.href} className={styles.eventAction}>
                      {isRegistrationClosed(event.closesAt) ? "View event" : "View and register"}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
