import { NextResponse } from "next/server";
import { z } from "zod";

import { requireLearner } from "@/lib/learner-auth";
import { validateOrigin } from "@/lib/csrf";
import { connectToDatabase } from "@/lib/mongodb";
import LearnerProgress from "@/models/LearnerProgress";
import { tutorials } from "@/lib/data/tutorials";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const updateProgressSchema = z.object({
  tutorialSlug: z.string().trim().min(1).max(200),
  completedStep: z.number().int().min(1).max(50),
});

export async function GET() {
  try {
    const session = await requireLearner();

    await connectToDatabase();

    const progress = await LearnerProgress.find({
      userId: session.userId,
    }).lean();

    return NextResponse.json({ progress });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json(
        { error: "Please sign in." },
        { status: 401 }
      );
    }

    console.error("Failed to fetch progress:", error);
    return NextResponse.json(
      { error: "Unable to fetch progress." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const originError = validateOrigin(request);
  if (originError) return originError;

  try {
    const session = await requireLearner();

    const body: unknown = await request.json();
    const parsed = updateProgressSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid progress data." },
        { status: 400 }
      );
    }

    const { tutorialSlug, completedStep } = parsed.data;

    const tutorial = tutorials.find((t) => t.slug === tutorialSlug);
    if (!tutorial) {
      return NextResponse.json(
        { error: "Tutorial not found." },
        { status: 404 }
      );
    }

    if (completedStep > tutorial.steps.length) {
      return NextResponse.json(
        { error: "Invalid step number." },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const existing = await LearnerProgress.findOne({
      userId: session.userId,
      tutorialSlug,
    });

    if (existing) {
      if (!existing.completedSteps.includes(completedStep)) {
        existing.completedSteps.push(completedStep);
        existing.completedSteps.sort((a, b) => a - b);
      }

      const allComplete =
        existing.completedSteps.length === tutorial.steps.length;
      existing.isComplete = allComplete;
      if (allComplete && !existing.completedAt) {
        existing.completedAt = new Date();
      }

      await existing.save();

      return NextResponse.json({
        success: true,
        progress: {
          tutorialSlug,
          completedSteps: existing.completedSteps,
          isComplete: existing.isComplete,
        },
      });
    }

    const newProgress = await LearnerProgress.create({
      userId: session.userId,
      tutorialSlug,
      completedSteps: [completedStep],
      isComplete: tutorial.steps.length === 1,
      completedAt: tutorial.steps.length === 1 ? new Date() : null,
    });

    return NextResponse.json(
      {
        success: true,
        progress: {
          tutorialSlug,
          completedSteps: newProgress.completedSteps,
          isComplete: newProgress.isComplete,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json(
        { error: "Please sign in." },
        { status: 401 }
      );
    }

    console.error("Failed to update progress:", error);
    return NextResponse.json(
      { error: "Unable to update progress." },
      { status: 500 }
    );
  }
}
