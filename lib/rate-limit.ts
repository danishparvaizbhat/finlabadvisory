import "server-only";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_KEYS = 5000;

const requests = new Map<string, number[]>();

/**
 * Sliding-window limit held in memory. Each server instance keeps its own count,
 * so on Cloudflare this slows abuse but doesn't fully stop it. For a hard limit,
 * replace this function with a shared store such as a Durable Object.
 */
export function isRateLimited(key: string, now = Date.now()): boolean {
  const recent = (requests.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    requests.set(key, recent);
    return true;
  }
  recent.push(now);
  requests.delete(key); // Re-insert so the map stays ordered from oldest to newest.
  requests.set(key, recent);
  if (requests.size > MAX_KEYS) {
    const oldest = requests.keys().next().value;
    if (oldest !== undefined) requests.delete(oldest);
  }
  return false;
}
