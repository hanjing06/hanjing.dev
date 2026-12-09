import { createHash } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { posts } from '@/content/posts';
import { projects } from '@/content/projects';
import { hasRedis, redis } from './redis';

/**
 * View counts for the whole site, each project and each blog post.
 *
 * Each visitor counts once per page per day. A visitor is a hash of their IP,
 * browser and the date, so nothing personal is stored and nothing links one
 * day to the next. No cookies.
 *
 * Stored in Redis (lib/redis.ts) when configured, else .data/views.json.
 */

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

type Store = { views: Record<string, number>; seen: Record<string, number> };

async function readFile(): Promise<Store> {
  try {
    return JSON.parse(await fs.readFile(FILE, 'utf8'));
  } catch {
    return { views: {}, seen: {} };
  }
}

/** Counts a view of `page` unless this visitor was already counted today, then returns the page's views. */
export async function countView(page: string, visitor: string): Promise<number> {
  const seenKey = `seen:${page}:${visitor}`;
  if (hasRedis()) {
    const first = await redis(['SET', seenKey, 1, 'NX', 'EX', DAY_S]);
    if (first === 'OK') return Number(await redis(['INCR', `views:${page}`]));
    return views(page);
  }
  const store = await readFile();
  const now = Date.now();
  for (const [key, expires] of Object.entries(store.seen)) if (expires < now) delete store.seen[key];
  if (!store.seen[seenKey]) {
    store.seen[seenKey] = now + DAY_S * 1000;
    store.views[page] = (store.views[page] ?? 0) + 1;
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(store, null, 2));
  }
  return store.views[page] ?? 0;
}

export async function views(page: string): Promise<number> {
  if (hasRedis()) return Number((await redis(['GET', `views:${page}`])) ?? 0);
  return (await readFile()).views[page] ?? 0;
}
