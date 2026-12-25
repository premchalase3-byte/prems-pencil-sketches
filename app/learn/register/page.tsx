import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getLearnerSession } from "@/lib/learner-auth";
import LearnerRegisterForm from "@/components/learning/LearnerRegisterForm";

export const metadata: Metadata = {
  title: "Create Account",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function LearnerRegisterPage() {
  const session = await getLearnerSession();
  if (session) redirect("/learn/dashboard");

  return (
    <main className="flex min-h-[calc(100vh-73px)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link href="/learn" className="mb-8 block text-center">
          <span
            className="font-display block text-3xl font-semibold tracking-tight"
          >
            Learning Studio
          </span>
          <span className="mt-1 block text-[10px] tracking-[0.28em] text-subtle">
            PREM&apos;S PENCIL SKETCHES
          </span>
        </Link>

        <section className="rounded-3xl border border-border bg-white p-7 shadow-[0_18px_60px_rgba(50,40,25,0.07)] sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-muted">
            Start learning
          </p>
          <h1
            className="font-display mt-3 text-2xl font-semibold text-charcoal"
          >
            Create your account
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted">
            Free access to tutorials, drawing tools, and practice exercises.
          </p>
          <LearnerRegisterForm />
        </section>

        <p className="mt-6 text-center text-xs text-subtle">
          <Link href="/" className="transition hover:text-gold-text">
            Return to the main website
          </Link>
        </p>
      </div>
    </main>
  );
}
