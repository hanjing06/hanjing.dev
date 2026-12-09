'use client';

import { useEffect, useState } from 'react';

/**
 * Counts a view of `page` ("site", "project/<slug>" or "blog/<slug>") and
 * shows the total, e.g. "1,204 views" (or "1,204 reads" with `noun="read"`). Shows nothing until the number
 * arrives, or at all if counting is unavailable. See lib/views.ts.
 */
export default function ViewCount({ page, prefix = '', noun = 'view' }: { page: string; prefix?: string; noun?: 'view' | 'read' }) {
  const [views, setViews] = useState<number | null>(null);
  useEffect(() => {
    let live = true;
    fetch('/api/views', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page }),
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((result: { views: number } | null) => {
        if (live && result) setViews(result.views);
      })
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [page]);
  if (views === null) return null;
  return (
    <span className="motion-safe:animate-[fade-in_0.3s_ease-out]">
      {`${prefix}${views.toLocaleString('en-US')} ${noun}${views === 1 ? '' : 's'}`}
    </span>
  );
}
