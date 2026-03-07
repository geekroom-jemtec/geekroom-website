import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — GeekRoom JEMTEC",
  description: "Get in touch with GeekRoom JEMTEC.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-4xl font-bold">Contact</h1>
      <p className="mt-4 text-lg text-foreground/80">
        Have questions or want to collaborate? Reach out to us.
      </p>
      <div className="mt-12 space-y-6">
        <div>
          <h3 className="font-semibold">Email</h3>
          <a
            href="mailto:geekroom@jemtec.in"
            className="text-foreground/80 underline hover:text-foreground"
          >
            geekroom@jemtec.in
          </a>
        </div>
        <div>
          <h3 className="font-semibold">Social</h3>
          <p className="text-foreground/80">Follow us on LinkedIn, Instagram, and GitHub.</p>
        </div>
        <div>
          <h3 className="font-semibold">Send a message</h3>
          <form className="mt-3 space-y-3">
            <input
              type="email"
              placeholder="Your email"
              className="w-full rounded-md border border-foreground/20 bg-background px-3 py-2"
            />
            <textarea
              placeholder="Your message"
              rows={4}
              className="w-full rounded-md border border-foreground/20 bg-background px-3 py-2"
            />
            <button
              type="submit"
              className="rounded-md bg-foreground px-6 py-2 text-background transition hover:opacity-90"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
