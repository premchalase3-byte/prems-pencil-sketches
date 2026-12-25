import type { Metadata } from "next";
import Link from "next/link";
import { requireActiveLearner } from "@/lib/learner-session";
import { connectToDatabase } from "@/lib/mongodb";
import LearnerProgress from "@/models/LearnerProgress";
import { tutorials } from "@/lib/data/tutorials";
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Your Progress",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function ProgressPage() {
  const learner = await requireActiveLearner();

  await connectToDatabase();

  const progressRecords = await LearnerProgress.find({
    userId: learner.id,
  }).lean();

  const progressMap = new Map(
    progressRecords.map((p) => [p.tutorialSlug, p])
  );

  const totalTutorials = tutorials.length;
  const completedTutorials = progressRecords.filter(
    (p) => p.isComplete
  ).length;
  const inProgressTutorials = progressRecords.filter(
    (p) => !p.isComplete && p.completedSteps.length > 0
  ).length;
  const totalSteps = tutorials.reduce(
    (sum, t) => sum + t.steps.length,
    0
  );
  const completedSteps = progressRecords.reduce(
    (sum, p) => sum + p.completedSteps.length,
    0
  );

  return (
    <main className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <section className="pb-8">
          <div className="flex items-start gap-3">
            <BarChart3 className="mt-1 h-6 w-6 text-[#b18a52]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b18a52]">
                Learning Studio
              </p>
              <h1
                className="mt-2 text-3xl font-semibold text-[#222]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Your Progress
              </h1>
              <p className="mt-3 text-sm leading-6 text-[#77716a]">
                Track your learning journey across all tutorials and
                exercises.
              </p>
            </div>
          </div>
        </section>

        {/* Stats overview */}
        <div className="mb-8 grid gap-4 sm:grid-cols-4">
          {[
            {
              label: "Completed",
              value: completedTutorials,
              sub: `of ${totalTutorials} tutorials`,
            },
            {
              label: "In progress",
              value: inProgressTutorials,
              sub: "tutorials started",
            },
            {
              label: "Steps done",
              value: completedSteps,
              sub: `of ${totalSteps} total`,
            },
            {
              label: "Overall",
              value:
                totalSteps > 0
                  ? `${Math.round((completedSteps / totalSteps) * 100)}%`
                  : "0%",
              sub: "completion",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#e9e1d6] bg-white p-5 text-center"
            >
              <p className="text-2xl font-bold text-[#332c23]">
                {stat.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#625b52]">
                {stat.label}
              </p>
              <p className="text-xs text-[#8b8175]">{stat.sub}</p>
            </div>
          ))}
        </div>

        {/* Tutorial list with progress */}
        <section className="space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-[#332c23]">
            <BookOpen className="h-5 w-5 text-[#b18a52]" />
            All Tutorials
          </h2>

          {tutorials.map((tutorial) => {
            const progress = progressMap.get(tutorial.slug);
            const stepsCompleted = progress?.completedSteps.length ?? 0;
            const totalStepsInTutorial = tutorial.steps.length;
            const percentage =
              totalStepsInTutorial > 0
                ? Math.round(
                    (stepsCompleted / totalStepsInTutorial) * 100
                  )
                : 0;
            const isComplete = progress?.isComplete ?? false;

            return (
              <Link
                key={tutorial.slug}
                href={`/learn/tutorials/${tutorial.slug}`}
                className="group flex items-center gap-4 rounded-2xl border border-[#e9e1d6] bg-white p-5 transition hover:border-[#C8A165] hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f1e8d9]">
                  {isComplete ? (
                    <CheckCircle2 className="h-6 w-6 text-green-600" />
                  ) : (
                    <span className="text-sm font-bold text-[#98713d]">
                      {percentage}%
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-[#292622] group-hover:text-[#98713d]">
                    {tutorial.title}
                  </h3>
                  <div className="mt-1 flex items-center gap-3 text-xs text-[#8b8175]">
                    <span className="capitalize">
                      {tutorial.difficulty}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {tutorial.estimatedMinutes} min
                    </span>
                    <span>
                      {stepsCompleted}/{totalStepsInTutorial} steps
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#eee7dd]">
                    <div
                      className={`h-full rounded-full transition-all ${
                        isComplete ? "bg-green-500" : "bg-[#C8A165]"
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>

                <ArrowRight className="h-4 w-4 shrink-0 text-[#b18a52] opacity-0 transition group-hover:opacity-100" />
              </Link>
            );
          })}

          {tutorials.length === 0 && (
            <p className="rounded-2xl border border-[#e9e1d6] bg-white p-8 text-center text-sm text-[#77716a]">
              No tutorials available yet.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
