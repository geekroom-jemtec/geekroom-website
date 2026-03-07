import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — GeekRoom JEMTEC",
  description: "Learn about GeekRoom, the tech society at JEMTEC. Our mission, vision, and journey.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-4xl font-bold">About GeekRoom JEMTEC</h1>
      <p className="mt-6 text-lg text-foreground/80">
        GeekRoom is the official tech society of JEMTEC, fostering innovation,
        collaboration, and technical excellence among students.
      </p>
      <div className="mt-12 space-y-8">
        <section>
          <h2 className="text-2xl font-semibold">Our Mission</h2>
          <p className="mt-2 text-foreground/80">
            To create a vibrant community where students can learn, build, and
            grow together through technology and innovation.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold">Our Vision</h2>
          <p className="mt-2 text-foreground/80">
            To be the cornerstone of technical learning and innovation at JEMTEC,
            inspiring the next generation of tech leaders.
          </p>
        </section>
      </div>
    </main>
  );
}
