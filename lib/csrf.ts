
import { NextResponse } from "next/server";

/**
 * Validates that the request's Origin header matches its Host header.
 * Returns a 403 response on mismatch, or null if the request is allowed.
 *
 * Requests without an Origin header are permitted: same-origin browser
 * navigations and non-browser clients omit it.
 */
export function validateOrigin(request: Request): NextResponse | null {
  const origin = request.headers.get("origin");

  if (!origin) return null;

  const host = request.headers.get("host");

  if (!host) {
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 403 }
    );
  }

  try {
    const originUrl = new URL(origin);

    if (originUrl.host === host) return null;
  } catch {
    // Malformed Origin header.
  }

  return NextResponse.json(
    { error: "Invalid request origin." },
    { status: 403 }
  );
}
