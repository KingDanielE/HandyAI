/**
 * Simple fixed-window, in-memory rate limiter keyed by IP.
 *
 * Good enough as a basic spam brake, but note: on Vercel each serverless
 * instance has its own memory, so limits are per-instance and reset on cold
 * starts. For a hard guarantee, replace `hits` with a shared store
 * (e.g. Upstash Redis / Vercel KV) — the function signature can stay the same.
 */

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;
const MAX_TRACKED_KEYS = 5_000;

const hits = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string, now = Date.now()): { allowed: boolean; retryAfterSec: number } {
  const entry = hits.get(key);

  if (!entry || entry.resetAt <= now) {
    if (hits.size >= MAX_TRACKED_KEYS) prune(now);
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }

  entry.count += 1;
  const retryAfterSec = Math.ceil((entry.resetAt - now) / 1000);
  return { allowed: entry.count <= MAX_REQUESTS, retryAfterSec };
}

function prune(now: number) {
  for (const [key, entry] of hits) {
    if (entry.resetAt <= now) hits.delete(key);
  }
  // Still full (lots of distinct IPs in one window): drop the oldest entries.
  if (hits.size >= MAX_TRACKED_KEYS) {
    const excess = hits.size - MAX_TRACKED_KEYS + 1;
    let i = 0;
    for (const key of hits.keys()) {
      if (i++ >= excess) break;
      hits.delete(key);
    }
  }
}
