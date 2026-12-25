import type { Metadata } from "next";
import { requireActiveLearner } from "@/lib/learner-session";
import GridCalculatorTool from "@/components/learning/GridCalculator";
import { Calculator } from "lucide-react";

export const metadata: Metadata = {
  title: "Paper Grid Calculator",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function GridCalculatorPage() {
  await requireActiveLearner();

  return (
    <main className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <section className="pb-6">
          <div className="flex items-start gap-3">
            <Calculator className="mt-1 h-6 w-6 text-[#b18a52]" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b18a52]">
                Drawing Tool
              </p>
              <h1
                className="mt-2 text-3xl font-semibold text-[#222]"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Physical Paper Grid Calculator
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#77716a]">
                Enter your paper size and reference image dimensions to
                calculate exact grid measurements for your physical drawing
                paper. Get precise cell sizes for ruler-and-pencil gridding.
              </p>
            </div>
          </div>
        </section>

        <GridCalculatorTool />
      </div>
    </main>
  );
}
