import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Events — GeekRoom JEMTEC",
  description: "Upcoming and past events by GeekRoom JEMTEC.",
};

const mockEvents = [
  { slug: "hackathon-2025", title: "Hackathon 2025", date: "2025-04-15", type: "upcoming" },
  { slug: "workshop-react", title: "React Workshop", date: "2025-03-20", type: "upcoming" },
  { slug: "tech-talk-ai", title: "Tech Talk: AI & ML", date: "2025-02-10", type: "past" },
] as const;

export default function EventsPage() {
  const upcoming = mockEvents.filter((e) => e.type === "upcoming");
  const past = mockEvents.filter((e) => e.type === "past");

  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-bold">Events</h1>
      <p className="mt-4 text-lg text-foreground/80">
        Workshops, hackathons, and tech talks by GeekRoom.
      </p>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Upcoming</h2>
        <ul className="mt-4 space-y-4">
          {upcoming.map((event) => (
            <li key={event.slug}>
              <Link
                href={`/events/${event.slug}`}
                className="block rounded-lg border border-foreground/10 p-4 transition hover:border-foreground/20"
              >
                <h3 className="font-semibold">{event.title}</h3>
                <p className="text-sm text-foreground/70">{event.date}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Archive</h2>
        <ul className="mt-4 space-y-4">
          {past.map((event) => (
            <li key={event.slug}>
              <Link
                href={`/events/${event.slug}`}
                className="block rounded-lg border border-foreground/10 p-4 transition hover:border-foreground/20"
              >
                <h3 className="font-semibold">{event.title}</h3>
                <p className="text-sm text-foreground/70">{event.date}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
