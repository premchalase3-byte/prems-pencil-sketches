
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import { connectToDatabase } from "@/lib/mongodb";
import {
  createLearnerSession,
  verifyLearnerPassword,
} from "@/lib/learner-auth";
import { learnerLoginSchema } from "@/lib/validations";
import { validateOrigin } from "@/lib/csrf";
import { checkRateLimit } from "@/lib/rate-limit";
import User from "@/models/User";

// Pre-computed dummy hash so bcrypt always runs, preventing timing-based enumeration.
const DUMMY_HASH = bcrypt.hashSync("dummy-password-never-matches", 12);

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const originError = validateOrigin(request);
  if (originError) return originError;

  const rateLimitError = checkRateLimit(request, {
    name: "learner-login",
    windowMs: 15 * 60 * 1000,
    maxRequests: 10,
  });
  if (rateLimitError) return rateLimitError;

  try {
    const body: unknown = await request.json();
    const parsed = learnerLoginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Enter a valid email and password." },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const email = parsed.data.email.toLowerCase().trim();

    const user = await User.findOne({ email }).select("+passwordHash");

    // Always run bcrypt to prevent timing-based email enumeration.
    const hashToCompare = user?.passwordHash ?? DUMMY_HASH;
    const isValidPassword = await verifyLearnerPassword(
      parsed.data.password,
      hashToCompare
    );

    if (!user || !user.isActive || !isValidPassword) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    await createLearnerSession(user._id.toString());

    return NextResponse.json({
      success: true,
      user: {
        id: user._id.toString(),
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Learner login failed:", error);

    return NextResponse.json(
      { error: "Unable to sign in right now." },
      { status: 500 }
    );
  }
}
