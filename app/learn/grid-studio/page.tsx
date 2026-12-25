import type { Metadata } from "next";
import { requireActiveLearner } from "@/lib/learner-session";
import GridCanvas from "@/components/learning/GridCanvas";
import { Grid3X3 } from "lucide-react";

export const metadata: Metadata = {
  title: "Grid Drawing Studio",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function GridStudioPage() {
  await requireActiveLearner();

  return (
    <main className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <section className="pb-6">
          <div className="flex items-start gap-3">
            <Grid3X3 className="mt-1 h-6 w-6 text-[#b18a52]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b18a52]">
                Drawing Tool
              </p>
              <h1
                className="mt-2 text-3xl font-semibold text-[#222]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Grid Drawing Studio
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#77716a]">
                Upload a reference image and overlay a grid to practise
                the grid method. Adjust the grid size, colour, and opacity
                to suit your needs.
              </p>
            </div>
          </div>
        </section>

        <GridCanvas />
      </div>
    </main>
  );
}
