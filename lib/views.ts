import { createHash } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { posts } from '@/content/posts';
import { projects } from '@/content/projects';
import { hasRedis, redis } from './redis';

/**
 * View and read counts for the whole site, each project and each blog post.
 *
 * - A view is someone opening the page; a read is someone reaching its end
 *   after a while on it (components/ViewCount.tsx decides when).
 * - Each visitor counts once per page per day. A visitor is a hash of their
 *   IP, browser and the date, so nothing personal is stored and nothing
 *   links one day to the next. No cookies.
 *
 * Stored in Redis (lib/redis.ts) when configured, else .data/views.json.
 */

export type Kind = 'views' | 'reads';
export type Counts = Record<Kind, number>;

/** Every page that can be counted: "site", "project/<slug>" or "blog/<slug>". */
export const countedPages = new Set([
  'site',
  ...projects.map((project) => `project/${project.slug}`),
  ...posts.map((post) => `blog/${post.slug}`),
]);

const DAY_S = 24 * 60 * 60;
const FILE = path.join(process.cwd(), '.data', 'views.json');

/** Anonymous, per-day visitor id. */
export function visitorId(ip: string, userAgent: string) {
  const day = new Date().toISOString().slice(0, 10);
  const salt = process.env.VIEWS_SALT ?? 'hanjing.dev';
  return createHash('sha256').update(`${salt}|${day}|${ip}|${userAgent}`).digest('hex').slice(0, 24);
}

type Store = { counts: Record<string, Counts>; seen: Record<string, number> };

async function readFile(): Promise<Store> {
  try {
    return JSON.parse(await fs.readFile(FILE, 'utf8'));
  } catch {
    return { counts: {}, seen: {} };
  }
}

/** Adds one `kind` to `page` unless this visitor was already counted today, then returns the page's counts. */
export async function count(page: string, kind: Kind, visitor: string): Promise<Counts> {
  const seenKey = `seen:${kind}:${page}:${visitor}`;
  if (hasRedis()) {
    const first = await redis(['SET', seenKey, 1, 'NX', 'EX', DAY_S]);
    if (first === 'OK') await redis(['HINCRBY', `counts:${page}`, kind, 1]);
    return totals(page);
  }
  const store = await readFile();
  const now = Date.now();
  for (const [key, expires] of Object.entries(store.seen)) if (expires < now) delete store.seen[key];
  if (!store.seen[seenKey]) {
    store.seen[seenKey] = now + DAY_S * 1000;
    const counts = (store.counts[page] ??= { views: 0, reads: 0 });
    counts[kind] += 1;
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(store, null, 2));
  }
  return store.counts[page] ?? { views: 0, reads: 0 };
}

export async function totals(page: string): Promise<Counts> {
  if (hasRedis()) {
    const [views, reads]: (string | null)[] = await redis(['HMGET', `counts:${page}`, 'views', 'reads']);
    return { views: Number(views ?? 0), reads: Number(reads ?? 0) };
  }
  return (await readFile()).counts[page] ?? { views: 0, reads: 0 };
}
