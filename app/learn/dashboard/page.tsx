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
            <Sparkles className="mt-1 h-6 w-6 text-[#b18a52]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b18a52]">
                Learning Studio
              </p>
              <h1
                className="mt-2 text-3xl font-semibold text-[#222]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Welcome back, {firstName}.
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#77716a]">
                Continue your pencil sketching journey. Pick up where you
                left off or explore something new.
              </p>
            </div>
          </div>
        </section>

        {/* Quick start */}
        <section className="rounded-2xl border border-[#e9d9bd] bg-[#fbf6ed] p-6 sm:p-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b18a52]">
            Recommended next step
          </h2>
          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3
                className="text-xl font-semibold text-[#332c23]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Start with your first tutorial
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#746858]">
                Begin with the fundamentals — learn about pencil grades,
                paper types, and basic strokes before moving on to your
                first complete drawing.
              </p>
            </div>
            <Link
              href="/learn/tutorials"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#292622] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#443a30]"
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
              className="rounded-2xl border border-[#e9e1d6] bg-white p-6 transition hover:shadow-md"
            >
              <link.icon className="h-6 w-6 text-[#b18a52]" />
              <h3 className="mt-4 text-base font-semibold text-[#292622]">
                {link.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#77716a]">
                {link.description}
              </p>
              <Link
                href={link.href}
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#98713d] hover:underline"
              >
                {link.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>

        {/* Back to main site */}
        <section className="mt-10 border-t border-[#eee7dd] pt-6">
          <Link
            href="/"
            className="text-sm text-[#928a80] transition hover:text-[#a17b45]"
          >
            &larr; Back to PREM&apos;S Pencil Sketches
          </Link>
        </section>
      </div>
    </main>
  );
}
