import type { Metadata } from "next";
import { Footer } from "@/components/landing/footer";
import { Navbar } from "@/components/landing/navbar";
import { getContent } from "@/lib/content/load";
import { getUpcomingEvents } from "@/lib/events";
import { EventsExperience } from "./events-experience";
import styles from "./events.module.css";

export const metadata: Metadata = {
  title: "Events | SYS-Arena",
  description: "Explore upcoming SYS-Arena gaming and technology events.",
  alternates: { canonical: "/events" },
};

export default async function EventsPage() {
  const [content, events] = await Promise.all([getContent(), getUpcomingEvents()]);

  return (
    <div className={styles.eventsPage}>
      <Navbar nav={content.nav} variant="events" />
      <main>
        <EventsExperience events={events} copy={content.events} services={content.services} />
      </main>
      <Footer footer={content.footer} site={content.site} variant="events" />
    </div>
  );
}
