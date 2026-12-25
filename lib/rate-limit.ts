
import { NextResponse } from "next/server";

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const stores = new Map<string, Map<string, RateLimitEntry>>();

function getStore(name: string): Map<string, RateLimitEntry> {
  let store = stores.get(name);

  if (!store) {
    store = new Map();
    stores.set(name, store);
  }

  return store;
}

export type RateLimitConfig = {
  name: string;
  windowMs: number;
  maxRequests: number;
};

/**
 * Returns a 429 response if the caller exceeds the configured limit,
 * or null if the request is allowed.
 *
 * Uses an in-memory sliding-window store. Each serverless function
 * instance maintains its own store, so this provides per-container
 * protection only. For cross-instance rate limiting on Vercel,
 * replace with a persistent store such as Upstash Redis.
 */
export function checkRateLimit(
  request: Request,
  config: RateLimitConfig
): NextResponse | null {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() ?? "unknown";

  const store = getStore(config.name);
  const now = Date.now();

  if (store.size > 10_000) {
    for (const [key, entry] of store) {
      if (entry.resetAt <= now) store.delete(key);
    }
  }

  const existing = store.get(ip);

  if (!existing || existing.resetAt <= now) {
    store.set(ip, { count: 1, resetAt: now + config.windowMs });
    return null;
  }

  existing.count += 1;

  if (existing.count > config.maxRequests) {
    const retryAfter = Math.ceil((existing.resetAt - now) / 1000);

    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfter) },
      }
    );
  }

  return null;
}
