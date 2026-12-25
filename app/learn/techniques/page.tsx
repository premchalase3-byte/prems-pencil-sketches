import type { Metadata } from "next";
import { requireActiveLearner } from "@/lib/learner-session";
import { getTechniquesByCategory } from "@/lib/data/techniques";
import {
  Palette,
  Lightbulb,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Shading Techniques",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const difficultyColours = {
  beginner: "bg-green-50 text-green-700",
  intermediate: "bg-amber-50 text-amber-700",
  advanced: "bg-red-50 text-red-700",
} as const;

export default async function TechniquesPage() {
  await requireActiveLearner();

  const grouped = getTechniquesByCategory();
  const categories = Object.entries(grouped);

  return (
    <main className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <section className="pb-8">
          <div className="flex items-start gap-3">
            <Palette className="mt-1 h-6 w-6 text-[#b18a52]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b18a52]">
                Reference Library
              </p>
              <h1
                className="mt-2 text-3xl font-semibold text-[#222]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Shading &amp; Drawing Techniques
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#77716a]">
                A reference guide to essential pencil techniques. Each entry
                includes step-by-step instructions, common mistakes to
                avoid, and what the technique is best suited for.
              </p>
            </div>
          </div>
        </section>

        {categories.map(([category, categoryTechniques]) => (
          <section key={category} className="mb-10">
            <h2 className="mb-4 text-lg font-semibold text-[#332c23]">
              {category}
            </h2>

            <div className="space-y-6">
              {categoryTechniques.map((technique) => (
                <article
                  key={technique.slug}
                  id={technique.slug}
                  className="rounded-2xl border border-[#e9e1d6] bg-white p-6 scroll-mt-20"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <h3
                      className="text-xl font-semibold text-[#292622]"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {technique.title}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-medium capitalize ${
                        difficultyColours[technique.difficulty]
                      }`}
                    >
                      {technique.difficulty}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-7 text-[#5a554e]">
                    {technique.description}
                  </p>

                  {/* How to */}
                  <div className="mt-5 rounded-xl bg-[#fbf6ed] p-4">
                    <h4 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#b18a52]">
                      <Lightbulb className="h-3.5 w-3.5" />
                      How to do it
                    </h4>
                    <ol className="space-y-1.5">
                      {technique.howTo.map((step, i) => (
                        <li
                          key={i}
                          className="flex gap-2 text-sm leading-6 text-[#746858]"
                        >
                          <span className="shrink-0 font-semibold text-[#98713d]">
                            {i + 1}.
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Common mistakes */}
                  <div className="mt-4 rounded-xl bg-red-50/50 p-4">
                    <h4 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      Common mistakes
                    </h4>
                    <ul className="space-y-1.5">
                      {technique.commonMistakes.map((mistake, i) => (
                        <li
                          key={i}
                          className="text-sm leading-6 text-red-700/80"
                        >
                          &bull; {mistake}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Best for */}
                  <div className="mt-4">
                    <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#625b52]">
                      Best for
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {technique.bestFor.map((use) => (
                        <span
                          key={use}
                          className="inline-flex items-center gap-1 rounded-full bg-[#f1e8d9] px-3 py-1 text-xs text-[#746858]"
                        >
                          <CheckCircle2 className="h-3 w-3 text-[#b18a52]" />
                          {use}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
