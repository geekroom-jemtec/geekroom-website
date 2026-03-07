import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Join Us — GeekRoom JEMTEC",
  description: "Join GeekRoom JEMTEC. Recruitment form and membership info.",
};

export default function JoinPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-4xl font-bold">Join Us</h1>
      <p className="mt-4 text-lg text-foreground/80">
        Fill out the form below to apply for membership in GeekRoom.
      </p>
      <form className="mt-12 space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            name="name"
            required
            className="mt-1 w-full rounded-md border border-foreground/20 bg-background px-3 py-2"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            required
            className="mt-1 w-full rounded-md border border-foreground/20 bg-background px-3 py-2"
          />
        </div>
        <div>
          <label htmlFor="year" className="block text-sm font-medium">
            Year / Branch
          </label>
          <input
            id="year"
            type="text"
            name="year"
            placeholder="e.g. 2nd year, CSE"
            className="mt-1 w-full rounded-md border border-foreground/20 bg-background px-3 py-2"
          />
        </div>
        <div>
          <label htmlFor="interest" className="block text-sm font-medium">
            Areas of Interest
          </label>
          <textarea
            id="interest"
            name="interest"
            rows={4}
            placeholder="Web dev, AI, Design, etc."
            className="mt-1 w-full rounded-md border border-foreground/20 bg-background px-3 py-2"
          />
        </div>
        <button
          type="submit"
          className="rounded-md bg-foreground px-6 py-2 text-background transition hover:opacity-90"
        >
          Submit Application
        </button>
      </form>
    </main>
  );
}
