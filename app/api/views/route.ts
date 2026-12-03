import { count, countedPages, totals, visitorId, type Kind } from '@/lib/views';

export const dynamic = 'force-dynamic';

/** Crawlers, link previews and test browsers don't count. */
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|embedly|whatsapp|curl|wget|python|axios|node-fetch/i;

/** Plenty for real browsing; stops one address from hammering the counter. Per server instance. */
const RATE = { max: 60, windowMs: 10 * 60 * 1000 };
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  const times = (recent.get(ip) ?? []).filter((t) => now - t < RATE.windowMs);
  recent.set(ip, [...times, now]);
  return times.length >= RATE.max;
}

/** `POST /api/views { page, kind: 'views' | 'reads' }` counts it (once a day per visitor) → `{ views, reads }`. */
export async function POST(request: Request) {
  let body: { page?: unknown; kind?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'bad request' }, { status: 400 });
  }
  const page = typeof body.page === 'string' ? body.page : '';
  const kind: Kind | null = body.kind === 'views' || body.kind === 'reads' ? body.kind : null;
  if (!countedPages.has(page) || !kind) return Response.json({ error: 'bad request' }, { status: 400 });

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const userAgent = request.headers.get('user-agent') ?? '';
  try {
    if (BOT.test(userAgent) || tooMany(ip)) return Response.json(await totals(page));
    return Response.json(await count(page, kind, visitorId(ip, userAgent)));
  } catch {
    return Response.json({ error: 'counts unavailable' }, { status: 503 });
  }
}
