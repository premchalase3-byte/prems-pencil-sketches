
import { NextResponse } from "next/server";
import {
  createAdminSession,
  verifyAdminCredentials,
} from "@/lib/auth";
import { loginSchema } from "@/lib/validations";
import { validateOrigin } from "@/lib/csrf";
import { checkRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const originError = validateOrigin(request);
  if (originError) return originError;

  const rateLimitError = checkRateLimit(request, {
    name: "admin-login",
    windowMs: 15 * 60 * 1000,
    maxRequests: 5,
  });
  if (rateLimitError) return rateLimitError;

  try {
    const body: unknown = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Enter a valid username and password." },
        { status: 400 }
      );
    }

    const isValid = await verifyAdminCredentials(
      parsed.data.username,
      parsed.data.password
    );

    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid username or password." },
        { status: 401 }
      );
    }

    await createAdminSession();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin login failed:", error);

    return NextResponse.json(
      { error: "Unable to sign in. Check server configuration." },
      { status: 500 }
    );
  }
}
