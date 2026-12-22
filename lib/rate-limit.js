/**
 * rate-limit.js — sliding-window limiter. On serverless platforms the memory is
 * per instance, so this is a best-effort guard against casual abuse, not a hard cap.
 */
export function createRateLimiter({ max = 8, windowMs = 10 * 60 * 1000, now = () => Date.now() } = {}) {
  const hits = new Map();
  return {
    /** Returns true when the request is allowed. */
    check(key) {
      const t = now();
      const recent = (hits.get(key) ?? []).filter((at) => t - at < windowMs);
      if (recent.length >= max) {
        hits.set(key, recent);
        return false;
      }
      recent.push(t);
      hits.set(key, recent);
      if (hits.size > 5000) for (const [k, v] of hits) if (v.every((at) => t - at >= windowMs)) hits.delete(k);
      return true;
    },
  };
}
