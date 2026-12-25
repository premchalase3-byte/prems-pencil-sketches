import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireActiveLearner } from "@/lib/learner-session";
import { connectToDatabase } from "@/lib/mongodb";
import LearnerProgress from "@/models/LearnerProgress";
import { getTutorialBySlug, tutorials } from "@/lib/data/tutorials";
import StepCompleteButton from "@/components/learning/StepCompleteButton";
import {
  ArrowLeft,
  Clock,
  Lightbulb,
  CheckCircle2,
  Package,
} from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tutorial = getTutorialBySlug(slug);

  if (!tutorial) {
    return { title: "Tutorial Not Found" };
  }

  return {
    title: tutorial.title,
    description: tutorial.description,
    robots: { index: false, follow: false },
  };
}

export function generateStaticParams() {
  return tutorials.map((t) => ({ slug: t.slug }));
}

const difficultyColours = {
  beginner: "bg-green-50 text-green-700",
  intermediate: "bg-amber-50 text-amber-700",
  advanced: "bg-red-50 text-red-700",
} as const;

export default async function TutorialPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const learner = await requireActiveLearner();

  const { slug } = await params;
  const tutorial = getTutorialBySlug(slug);

  if (!tutorial) {
    notFound();
  }

  await connectToDatabase();
  const progress = await LearnerProgress.findOne({
    userId: learner.id,
    tutorialSlug: slug,
  }).lean();

  const completedSteps = new Set(progress?.completedSteps ?? []);

  return (
    <main className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Back link */}
        <Link
          href="/learn/tutorials"
          className="mb-6 inline-flex items-center gap-2 text-sm text-[#928a80] transition hover:text-[#98713d]"
        >
          <ArrowLeft className="h-4 w-4" />
          All tutorials
        </Link>

        {/* Header */}
        <header className="border-b border-[#e9e1d6] pb-6">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium capitalize ${
                difficultyColours[tutorial.difficulty]
              }`}
            >
              {tutorial.difficulty}
            </span>
            <span className="text-xs text-[#8b8175]">
              {tutorial.category}
            </span>
            <span className="flex items-center gap-1 text-xs text-[#8b8175]">
              <Clock className="h-3.5 w-3.5" />
              {tutorial.estimatedMinutes} min
            </span>
          </div>

          <h1
            className="mt-4 text-3xl font-semibold text-[#222]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {tutorial.title}
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#5a554e]">
            {tutorial.description}
          </p>
        </header>

        {/* Materials */}
        <section className="mt-8 rounded-2xl border border-[#e9e1d6] bg-white p-6">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-[#332c23]">
            <Package className="h-4 w-4 text-[#b18a52]" />
            Materials needed
          </h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {tutorial.materials.map((material) => (
              <li
                key={material}
                className="flex items-center gap-2 text-sm text-[#5a554e]"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#b18a52]" />
                {material}
              </li>
            ))}
          </ul>
        </section>

        {/* Steps */}
        <section className="mt-8 space-y-6">
          <h2
            className="text-xl font-semibold text-[#222]"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Step-by-Step Instructions
          </h2>

          {tutorial.steps.map((step) => (
            <article
              key={step.stepNumber}
              className="rounded-2xl border border-[#e9e1d6] bg-white p-6"
            >
              <div className="flex items-start gap-4">
                <StepCompleteButton
                  tutorialSlug={tutorial.slug}
                  stepNumber={step.stepNumber}
                  initialCompleted={completedSteps.has(step.stepNumber)}
                />
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold text-[#292622]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#5a554e]">
                    {step.instruction}
                  </p>

                  {step.tips.length > 0 && (
                    <div className="mt-4 rounded-xl bg-[#fbf6ed] p-4">
                      <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#b18a52]">
                        <Lightbulb className="h-3.5 w-3.5" />
                        Tips
                      </p>
                      <ul className="space-y-1.5">
                        {step.tips.map((tip, i) => (
                          <li
                            key={i}
                            className="text-sm leading-6 text-[#746858]"
                          >
                            &bull; {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Navigation */}
        <nav className="mt-10 flex items-center justify-between border-t border-[#e9e1d6] pt-6">
          <Link
            href="/learn/tutorials"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#98713d] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            All tutorials
          </Link>
        </nav>
      </div>
    </main>
  );
}
