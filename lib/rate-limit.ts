/**
 * Minimal in-memory rate limiter for a single Next.js server instance.
 * For multi-instance deployments, replace with Redis (see README).
 */
const buckets = new Map<string, { start: number; count: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 8;

export function rateLimit(key: string) {
  const now = Date.now();
  const entry = buckets.get(key);
  if (!entry || now - entry.start > WINDOW_MS) {
    buckets.set(key, { start: now, count: 1 });
    return { allowed: true, remaining: MAX_REQUESTS - 1 };
  }
  entry.count += 1;
  if (entry.count > MAX_REQUESTS) {
    return { allowed: false, remaining: 0, retryAfter: Math.ceil((entry.start + WINDOW_MS - now) / 1000) };
  }
  return { allowed: true, remaining: MAX_REQUESTS - entry.count };
}

export function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : (request.headers.get("x-real-ip") || "unknown");
  return ip;
}
