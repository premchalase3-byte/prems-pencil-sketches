
import type { Metadata } from "next";
import Link from "next/link";
import TrackOrderForm from "@/components/tracking/TrackOrderForm";

export const metadata: Metadata = {
  title: "Track Your Order | PREM'S Pencil Sketches",
  description:
    "Track your custom pencil sketch order and follow its production progress.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function TrackOrderPage() {
  return (
    <main className="min-h-screen bg-cream px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <header className="flex items-center justify-between border-b border-border-dark pb-6">
          <Link href="/" className="group">
            <span className="block text-2xl font-semibold tracking-wide text-charcoal-soft">
              PREM&apos;S
            </span>
            <span className="text-[10px] tracking-[0.25em] text-subtle">
              PENCIL SKETCHES
            </span>
          </Link>

          <Link
            href="/"
            className="text-sm text-gold-text transition hover:text-gold-text"
          >
            Back to website →
          </Link>
        </header>

        <section className="py-12 text-center sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-muted">
            Your artwork journey
          </p>

          <h1
            className="font-display mt-4 text-3xl font-semibold text-charcoal-soft sm:text-5xl"
          >
            Track Your Artwork
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">
            From the first outline to the final detailing, follow every
            step of your custom artwork&apos;s journey.
          </p>
        </section>

        <TrackOrderForm />

        <footer className="mt-16 border-t border-border-dark py-7 text-center">
          <p className="text-xs text-subtle">
            Handcrafted with care · PREM&apos;S Pencil Sketches
          </p>
        </footer>
      </div>
    </main>
  );
}
