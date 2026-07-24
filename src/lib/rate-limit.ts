/**
 * Simple in-memory rate limiter.
 * In production, use Upstash Redis or Vercel KV for distributed rate limiting.
 */

const store = new Map<string, { count: number; resetAt: number }>();

// Clean up old entries every 10 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of store) {
    if (entry.resetAt < now) store.delete(key);
  }
}, 600_000);

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; remaining: number; resetAt: number } {
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || entry.resetAt < now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1, resetAt: now + windowMs };
  }

  entry.count++;
  const remaining = Math.max(0, limit - entry.count);
  return { allowed: entry.count <= limit, remaining, resetAt: entry.resetAt };
}

// Pre-configured limits
export const LIMITS = {
  DEMO: { max: 5, window: 3600_000 },     // 5 per hour per IP
  REGISTER: { max: 3, window: 3600_000 },  // 3 per hour per IP
  TRIAL_PROPOSALS: 10,                      // 10 total during trial
  TRIAL_SCORES: 10,                         // 10 total during trial
  MONTHLY_PROPOSALS: 100,                   // 100 per month (paid)
  MONTHLY_SCORES: 100,                      // 100 per month (paid)
  YEARLY_PROPOSALS: 150,                    // 150 per month (paid)
  YEARLY_SCORES: 150,                       // 150 per month (paid)
} as const;
