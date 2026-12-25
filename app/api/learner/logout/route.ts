
import { NextResponse } from "next/server";
import { destroyLearnerSession } from "@/lib/learner-auth";
import { validateOrigin } from "@/lib/csrf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const originError = validateOrigin(request);
  if (originError) return originError;

  try {
    await destroyLearnerSession();

    return NextResponse.json({
      success: true,
      message: "You have been signed out.",
    });
  } catch (error) {
    console.error("Learner logout failed:", error);

    return NextResponse.json(
      { error: "Unable to sign out right now." },
      { status: 500 }
    );
  }
}
