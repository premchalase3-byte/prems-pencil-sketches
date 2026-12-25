
import { NextResponse } from "next/server";

import { connectToDatabase } from "@/lib/mongodb";
import {
  createLearnerSession,
  hashLearnerPassword,
} from "@/lib/learner-auth";
import { learnerRegisterSchema } from "@/lib/validations";
import { validateOrigin } from "@/lib/csrf";
import { checkRateLimit } from "@/lib/rate-limit";
import User from "@/models/User";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const originError = validateOrigin(request);
  if (originError) return originError;

  const rateLimitError = checkRateLimit(request, {
    name: "learner-register",
    windowMs: 60 * 60 * 1000,
    maxRequests: 5,
  });
  if (rateLimitError) return rateLimitError;

  try {
    const body: unknown = await request.json();
    const parsed = learnerRegisterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please check your registration details.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const { fullName, email, password } = parsed.data;

    // bcrypt only processes up to 72 bytes.
    if (Buffer.byteLength(password, "utf8") > 72) {
      return NextResponse.json(
        { error: "Password must not exceed 72 bytes." },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    }).lean();

    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const passwordHash = await hashLearnerPassword(password);

    const user = await User.create({
      fullName,
      email: normalizedEmail,
      passwordHash,
      role: "learner",
      isActive: true,
    });

    await createLearnerSession(user._id.toString());

    return NextResponse.json(
      {
        success: true,
        user: {
          id: user._id.toString(),
          fullName: user.fullName,
          email: user.email,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    // Handle a duplicate email race condition.
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    console.error("Learner registration failed:", error);

    return NextResponse.json(
      { error: "Unable to create your account right now." },
      { status: 500 }
    );
  }
}
