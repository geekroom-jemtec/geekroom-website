import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-24 text-center">
      <h1 className="text-5xl font-bold">GeekRoom Tech Society</h1>
      <p className="mt-6 text-xl text-foreground/80">
        Welcome to the official website of GeekRoom JEMTEC — where innovation meets community.
      </p>
      <div className="mt-12 flex flex-wrap justify-center gap-4">
        <Link
          href="/join"
          className="rounded-md bg-foreground px-6 py-3 text-background transition hover:opacity-90"
        >
          Join Us
        </Link>
        <Link
          href="/events"
          className="rounded-md border border-foreground/30 px-6 py-3 transition hover:border-foreground/50"
        >
          View Events
        </Link>
      </div>
    </main>
  );
}