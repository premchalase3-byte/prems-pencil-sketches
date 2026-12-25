"use client";

import { useState } from "react";
import { CheckCircle2, Circle, LoaderCircle } from "lucide-react";

export default function StepCompleteButton({
  tutorialSlug,
  stepNumber,
  initialCompleted,
}: {
  tutorialSlug: string;
  stepNumber: number;
  initialCompleted: boolean;
}) {
  const [completed, setCompleted] = useState(initialCompleted);
  const [loading, setLoading] = useState(false);

  async function toggleStep() {
    if (completed || loading) return;

    setLoading(true);
    try {
      const response = await fetch("/api/learner/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tutorialSlug, completedStep: stepNumber }),
      });

      if (response.ok) {
        setCompleted(true);
      }
    } catch {
      // Silently fail — user can retry
    } finally {
      setLoading(false);
    }
  }

  if (completed) {
    return (
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100">
        <CheckCircle2 className="h-5 w-5 text-green-600" />
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleStep}
      disabled={loading}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-light transition hover:bg-border-dark disabled:opacity-60"
      title="Mark step as complete"
    >
      {loading ? (
        <LoaderCircle className="h-5 w-5 animate-spin text-gold-text" />
      ) : (
        <Circle className="h-5 w-5 text-gold-text" />
      )}
    </button>
  );
}
