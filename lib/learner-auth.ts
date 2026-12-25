
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE_NAME = "prem_learner_session";
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 7;

function getSessionSecret(): Uint8Array {
  const secret = process.env.LEARNER_SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error(
      "LEARNER_SESSION_SECRET must be set and contain at least 32 characters."
    );
  }

  return new TextEncoder().encode(secret);
}

// Hash a learner's password before storing it.
export async function hashLearnerPassword(
  password: string
): Promise<string> {
  return bcrypt.hash(password, 12);
}

// Verify a learner's password against its stored hash.
export async function verifyLearnerPassword(
  password: string,
  passwordHash: string
): Promise<boolean> {
  return bcrypt.compare(password, passwordHash);
}

// Create a separate session for a learner.
export async function createLearnerSession(
  userId: string
): Promise<void> {
  const expiresAt = new Date(
    Date.now() + SESSION_DURATION_SECONDS * 1000
  );

  const token = await new SignJWT({ role: "learner" })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(getSessionSecret());

  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    expires: expiresAt,
    path: "/",
  });
}

// Read and verify the learner session.
export async function getLearnerSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) return null;

  try {
    const { payload } = await jwtVerify(
      token,
      getSessionSecret(),
      { algorithms: ["HS256"] }
    );

    if (payload.role !== "learner" || !payload.sub) {
      return null;
    }

    return {
      userId: payload.sub,
      role: "learner" as const,
    };
  } catch {
    return null;
  }
}

// Require a valid learner session.
export async function requireLearner() {
  const session = await getLearnerSession();

  if (!session) {
    throw new Error("UNAUTHORIZED");
  }

  return session;
}

// Delete the learner's session cookie.
export async function destroyLearnerSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
