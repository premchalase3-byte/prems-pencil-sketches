import Link from "next/link";
import {
  BookOpen,
  Grid3X3,
  Calculator,
  Palette,
  BarChart3,
  GraduationCap,
  Pencil,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Step-by-Step Tutorials",
    description:
      "Follow structured drawing lessons from basic shapes to complete portraits. Each tutorial breaks down complex subjects into manageable steps.",
  },
  {
    icon: Grid3X3,
    title: "Grid Drawing Studio",
    description:
      "Use our interactive grid overlay tool to practice the grid method — the same technique professional portrait artists use for accurate proportions.",
  },
  {
    icon: Calculator,
    title: "Paper Grid Calculator",
    description:
      "Calculate exact grid dimensions for your physical drawing paper. Enter your paper size and reference image proportions to get precise measurements.",
  },
  {
    icon: Palette,
    title: "Shading Techniques",
    description:
      "Master hatching, cross-hatching, blending, stippling and more. Learn how to create depth, texture, and realistic tonal values in your sketches.",
  },
  {
    icon: BarChart3,
    title: "Track Your Progress",
    description:
      "Mark lessons complete, track your skill development, and revisit techniques you want to practise. Your learning journey, all in one place.",
  },
  {
    icon: Pencil,
    title: "Practice Exercises",
    description:
      "Targeted exercises for each skill level — warm-up drills, contour studies, value scales, and timed gesture drawings to build confidence.",
  },
];

const learningPath = [
  "Understanding your pencils, paper, and erasers",
  "Basic shapes, lines, and proportions",
  "The grid method for accurate drawing",
  "Light, shadow, and tonal values",
  "Shading techniques and textures",
  "Putting it all together — complete portraits",
];

export default function LearnLandingPage() {
  return (
    <main>
      {/* Hero */}
      <section className="px-5 pb-14 pt-10 sm:pb-24 sm:pt-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-muted">
            Learn from a practising artist
          </p>

          <h1
            className="font-display mt-4 text-3xl font-semibold leading-tight text-charcoal sm:text-5xl lg:text-6xl"
          >
            Learn Pencil Sketching
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-body sm:mt-6 sm:text-lg">
            From your first pencil stroke to realistic portraits — structured
            tutorials, interactive drawing tools, and professional techniques
            to guide your creative journey.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/learn/register"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-semibold text-white shadow-sm transition hover:bg-gold-hover hover:shadow-md"
            >
              <GraduationCap className="h-5 w-5" />
              Start Learning — Free
            </Link>

            <Link
              href="/learn/login"
              className="inline-flex items-center gap-2 rounded-full border border-gold px-8 py-4 text-sm font-semibold text-gold-text transition hover:bg-gold-light"
            >
              Sign in to continue
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-white/60 px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-muted">
              Everything you need
            </p>
            <h2
              className="font-display mt-3 text-3xl font-semibold text-charcoal sm:text-4xl"
            >
              Your Complete Learning Toolkit
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-border bg-white p-6 transition hover:shadow-md"
              >
                <feature.icon className="h-6 w-6 text-gold-muted" />
                <h3 className="mt-4 text-base font-semibold text-charcoal-soft">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Path */}
      <section className="px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-muted">
              Structured progression
            </p>
            <h2
              className="font-display mt-3 text-3xl font-semibold text-charcoal sm:text-4xl"
            >
              Your Learning Path
            </h2>
            <p className="mt-4 text-sm leading-6 text-muted">
              Follow a structured path from fundamentals to finished portraits.
              Each stage builds on the last.
            </p>
          </div>

          <ol className="mt-10 space-y-4">
            {learningPath.map((step, index) => (
              <li
                key={index}
                className="flex items-start gap-4 rounded-xl border border-border bg-white p-5"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-light text-sm font-semibold text-gold-text">
                  {index + 1}
                </span>
                <span className="pt-1 text-sm leading-6 text-body">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What You'll Achieve */}
      <section className="bg-white/60 px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-border-dark bg-gold-bg p-8 sm:p-12">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-muted">
                What you will learn
              </p>
              <h2
                className="font-display mt-3 text-2xl font-semibold text-charcoal-soft sm:text-3xl"
              >
                Skills You&apos;ll Build
              </h2>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Draw accurate proportions using the grid method",
                "Create smooth gradients and realistic shading",
                "Understand light, shadow, and form",
                "Render hair, skin, and fabric textures",
                "Choose the right pencil grades for each effect",
                "Compose and frame your portrait drawings",
                "Build a consistent daily drawing practice",
                "Complete full portrait sketches from photographs",
              ].map((skill) => (
                <div
                  key={skill}
                  className="flex items-start gap-2.5 text-sm text-body"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-text" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/learn/register"
                className="inline-flex items-center gap-2 rounded-full bg-charcoal-soft px-8 py-4 text-sm font-semibold text-white shadow-sm transition hover:bg-charcoal-hover"
              >
                <GraduationCap className="h-5 w-5" />
                Start Your Journey
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Back to main site */}
      <section className="px-4 pb-12 pt-4">
        <div className="mx-auto max-w-4xl text-center">
          <Link
            href="/"
            className="text-sm text-subtle transition hover:text-gold-text"
          >
            &larr; Back to PREM&apos;S Pencil Sketches
          </Link>
        </div>
      </section>
    </main>
  );
}
