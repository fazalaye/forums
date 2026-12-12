/**
 * Minimal in-memory rate limiter for API routes.
 *
 * Not a perfect fit for multi-instance serverless deployments (each instance
 * keeps its own counters), but it is enough to blunt scripted abuse of the
 * public endpoints (newsletter signup spam, submission flooding, vote/comment
 * brute force). For a hard guarantee, move this to Redis/Upstash later.
 */

const buckets = new Map(); // key -> { count, resetAt }

// Periodically drop stale entries so the map doesn't grow forever.
let lastSweep = Date.now();
function sweep(now) {
  if (now - lastSweep < 60_000) return;
  lastSweep = now;
  for (const [key, entry] of buckets) {
    if (entry.resetAt <= now) buckets.delete(key);
  }
}

/**
 * Returns true when the caller is within limits (request allowed),
 * false when the limit is exceeded.
 *
 * @param {string} key       identity of the caller (e.g. "newsletter:1.2.3.4")
 * @param {number} limit     max requests per window
 * @param {number} windowMs  window size in milliseconds
 */
export function consumeRateLimit(key, limit, windowMs) {
  const now = Date.now();
  sweep(now);

  const entry = buckets.get(key);
  if (!entry || entry.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count += 1;
  return true;
}

/**
 * Best-effort client IP from proxy headers (Vercel / typical reverse proxies).
 */
export function getClientIp(request) {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

export function rateLimitResponse(retryAfterSeconds = 60) {
  return new Response(
    JSON.stringify({
      error: "Trop de requêtes depuis votre adresse. Réessayez dans un instant.",
    }),
    {
      status: 429,
      headers: {
        "Content-Type": "application/json",
        "Retry-After": String(retryAfterSeconds),
      },
    }
  );
}
