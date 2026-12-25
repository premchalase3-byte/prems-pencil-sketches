import type { Metadata } from "next";
import Link from "next/link";
import { requireActiveLearner } from "@/lib/learner-session";
import { getTutorialsByCategory } from "@/lib/data/tutorials";
import {
  Clock,
  ArrowRight,
  BookOpen,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Tutorials",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const difficultyColours = {
  beginner: "bg-green-50 text-green-700",
  intermediate: "bg-amber-50 text-amber-700",
  advanced: "bg-red-50 text-red-700",
} as const;

export default async function TutorialsPage() {
  await requireActiveLearner();

  const grouped = getTutorialsByCategory();
  const categories = Object.entries(grouped);

  return (
    <main className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <section className="pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-muted">
            Learning Studio
          </p>
          <h1
            className="font-display mt-2 text-3xl font-semibold text-charcoal"
          >
            Sketch Tutorials
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Step-by-step drawing lessons from fundamentals to portrait
            features. Each tutorial includes detailed instructions, tips,
            and a materials list.
          </p>
        </section>

        {categories.map(([category, categoryTutorials]) => (
          <section key={category} className="mb-10">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-charcoal-soft">
              <BookOpen className="h-5 w-5 text-gold-muted" />
              {category}
            </h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categoryTutorials.map((tutorial) => (
                <Link
                  key={tutorial.slug}
                  href={`/learn/tutorials/${tutorial.slug}`}
                  className="group rounded-2xl border border-border bg-white p-6 transition hover:border-gold hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium capitalize ${
                        difficultyColours[tutorial.difficulty]
                      }`}
                    >
                      {tutorial.difficulty}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-subtle">
                      <Clock className="h-3.5 w-3.5" />
                      {tutorial.estimatedMinutes} min
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold text-charcoal-soft group-hover:text-gold-text">
                    {tutorial.title}
                  </h3>

                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">
                    {tutorial.description}
                  </p>

                  <div className="mt-4 flex items-center gap-1.5 text-sm font-medium text-gold-text">
                    {tutorial.steps.length} steps
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
