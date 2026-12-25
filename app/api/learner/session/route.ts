
import { NextResponse } from "next/server";

import { requireLearner } from "@/lib/learner-auth";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await requireLearner();

    await connectToDatabase();

    const user = await User.findOne({
      _id: session.userId,
      isActive: true,
    })
      .select("fullName email role")
      .lean();

    if (!user) {
      return NextResponse.json(
        { error: "Your account could not be found." },
        { status: 401 }
      );
    }

    return NextResponse.json({
      authenticated: true,
      user: {
        id: user._id.toString(),
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    if (error instanceof Error && error.message === "UNAUTHORIZED") {
      return NextResponse.json(
        { authenticated: false, error: "Please sign in." },
        { status: 401 }
      );
    }

    console.error("Learner session check failed:", error);

    return NextResponse.json(
      { error: "Unable to verify your session." },
      { status: 500 }
    );
  }
}
