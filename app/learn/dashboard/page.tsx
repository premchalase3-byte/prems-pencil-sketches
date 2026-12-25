import type { Metadata } from "next";
import Link from "next/link";
import { requireActiveLearner } from "@/lib/learner-session";
import {
  BookOpen,
  Grid3X3,
  Calculator,
  Palette,
  BarChart3,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const quickLinks = [
  {
    href: "/learn/tutorials",
    icon: BookOpen,
    title: "Sketch Tutorials",
    description:
      "Step-by-step drawing lessons from basic shapes to full portraits.",
    cta: "Browse tutorials",
  },
  {
    href: "/learn/grid-studio",
    icon: Grid3X3,
    title: "Grid Drawing Studio",
    description:
      "Practice the grid method with an interactive overlay tool.",
    cta: "Open studio",
  },
  {
    href: "/learn/grid-calculator",
    icon: Calculator,
    title: "Paper Grid Calculator",
    description:
      "Calculate grid dimensions for your physical drawing paper.",
    cta: "Open calculator",
  },
  {
    href: "/learn/techniques",
    icon: Palette,
    title: "Shading Techniques",
    description:
      "Master hatching, blending, stippling, and more shading methods.",
    cta: "Explore techniques",
  },
  {
    href: "/learn/progress",
    icon: BarChart3,
    title: "Your Progress",
    description:
      "Track completed lessons and review your learning journey.",
    cta: "View progress",
  },
];

export default async function LearnerDashboardPage() {
  const learner = await requireActiveLearner();

  const firstName = learner.fullName.split(" ")[0];

  return (
    <main className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Welcome */}
        <section className="pb-8">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-1 h-6 w-6 text-gold-muted" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-muted">
                Learning Studio
              </p>
              <h1
                className="font-display mt-2 text-3xl font-semibold text-charcoal"
              >
                Welcome back, {firstName}.
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
                Continue your pencil sketching journey. Pick up where you
                left off or explore something new.
              </p>
            </div>
          </div>
        </section>

        {/* Quick start */}
        <section className="rounded-2xl border border-border-dark bg-gold-bg p-6 sm:p-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-muted">
            Recommended next step
          </h2>
          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3
                className="font-display text-xl font-semibold text-charcoal-soft"
              >
                Start with your first tutorial
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-body">
                Begin with the fundamentals — learn about pencil grades,
                paper types, and basic strokes before moving on to your
                first complete drawing.
              </p>
            </div>
            <Link
              href="/learn/tutorials"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-charcoal-soft px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-charcoal-hover"
            >
              <BookOpen className="h-5 w-5" />
              Browse Tutorials
            </Link>
          </div>
        </section>

        {/* Feature cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickLinks.map((link) => (
            <article
              key={link.href}
              className="rounded-2xl border border-border bg-white p-6 transition hover:shadow-md"
            >
              <link.icon className="h-6 w-6 text-gold-muted" />
              <h3 className="mt-4 text-base font-semibold text-charcoal-soft">
                {link.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {link.description}
              </p>
              <Link
                href={link.href}
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-gold-text hover:underline"
              >
                {link.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>

        {/* Back to main site */}
        <section className="mt-10 border-t border-border pt-6">
          <Link
            href="/"
            className="text-sm text-subtle transition hover:text-gold-text"
          >
            &larr; Back to PREM&apos;S Pencil Sketches
          </Link>
        </section>
      </div>
    </main>
  );
}
