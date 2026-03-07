import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Team — GeekRoom JEMTEC",
  description: "Meet the core team and members of GeekRoom JEMTEC.",
};

export default function TeamPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-bold">Core Team & Members</h1>
      <p className="mt-4 text-lg text-foreground/80">
        The people behind GeekRoom — dedicated to building and growing our
        tech community.
      </p>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <article
            key={i}
            className="rounded-lg border border-foreground/10 p-6"
          >
            <div className="h-24 w-24 rounded-full bg-foreground/10" />
            <h3 className="mt-4 font-semibold">Member {i}</h3>
            <p className="mt-1 text-sm text-foreground/70">Role</p>
            <p className="mt-2 text-sm text-foreground/80">
              Short bio placeholder.
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}
