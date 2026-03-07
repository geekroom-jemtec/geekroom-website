import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery — GeekRoom JEMTEC",
  description: "Media gallery from GeekRoom events and activities.",
};

export default function GalleryPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-bold">Media Gallery</h1>
      <p className="mt-4 text-lg text-foreground/80">
        Photos and videos from our events and meetups.
      </p>
      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="aspect-square rounded-lg bg-foreground/10"
          />
        ))}
      </div>
    </main>
  );
}
