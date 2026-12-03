'use client';

import { useEffect, useRef, useState } from 'react';

type Kind = 'views' | 'reads';
type Counts = Record<Kind, number>;

/** Seconds on a page before reaching its end counts as a read. */
const READ_AFTER_S = 30;

function record(page: string, kind: Kind): Promise<Counts | null> {
  return fetch('/api/views', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ page, kind }),
    keepalive: true,
  })
    .then((response) => (response.ok ? response.json() : null))
    .catch(() => null);
}

function plural(n: number, word: string) {
  return `${n.toLocaleString('en-US')} ${word}${n === 1 ? '' : 's'}`;
}

/**
 * Counts a view of `page` ("site", "project/<slug>" or "blog/<slug>") and
 * shows the totals, e.g. "1,204 views · 318 reads". Shows nothing until the
 * numbers arrive, or at all if counting is unavailable. See lib/views.ts.
 */
export default function ViewCount({ page, reads = true, prefix = '' }: { page: string; reads?: boolean; prefix?: string }) {
  const [counts, setCounts] = useState<Counts | null>(null);
  useEffect(() => {
    let live = true;
    void record(page, 'views').then((result) => {
      if (live && result) setCounts(result);
    });
    return () => {
      live = false;
    };
  }, [page]);
  if (!counts) return null;
  const text = reads ? `${plural(counts.views, 'view')} · ${plural(counts.reads, 'read')}` : plural(counts.views, 'view');
  return <span className="motion-safe:animate-[fade-in_0.3s_ease-out]">{prefix + text}</span>;
}

/**
 * Put at the end of a write-up: once it scrolls into view, and the visitor
 * has been on the page at least READ_AFTER_S seconds, that counts as a read.
 */
export function ReadMarker({ page }: { page: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let reached = false;
    let waited = false;
    let done = false;
    const maybeRead = () => {
      if (done || !reached || !waited) return;
      done = true;
      observer.disconnect();
      void record(page, 'reads');
    };
    const timer = window.setTimeout(() => {
      waited = true;
      maybeRead();
    }, READ_AFTER_S * 1000);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      reached = true;
      maybeRead();
    });
    observer.observe(el);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [page]);
  return <div ref={ref} aria-hidden="true" />;
}
