/**
 * Redis over REST (Upstash, or Vercel's Redis/KV integration), shared by the
 * guest book and the view counts. Configured by UPSTASH_REDIS_REST_URL +
 * UPSTASH_REDIS_REST_TOKEN (or KV_REST_API_URL + KV_REST_API_TOKEN); when
 * they're missing, each feature falls back to a JSON file in `.data/`.
 *
 * The database may be shared with other projects, so every key this site
 * writes starts with `hanjing.dev:` (e.g. `hanjing.dev:counts:site`).
 */

const PREFIX = 'hanjing.dev:';

function config() {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  return url && token ? { url, token } : null;
}

/** True when Redis is configured; otherwise use the local file fallback. */
export function hasRedis() {
  return config() !== null;
}

/**
 * Run one Redis command, e.g. `redis(['INCR', 'key'])`, and return its result.
 * Only for commands whose one key is their first argument (GET, SET, LPUSH,
 * HMGET, …): that key gets the site's prefix.
 */
export async function redis([command, key, ...rest]: [string, string, ...(string | number)[]]) {
  const db = config();
  if (!db) throw new Error('redis is not configured');
  const response = await fetch(db.url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${db.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify([command, PREFIX + key, ...rest]),
    cache: 'no-store',
  });
  if (!response.ok) throw new Error(`redis: ${response.status}`);
  return (await response.json()).result;
}
