'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import DeskHero from '@/components/desk/DeskHero';
import SimpleHome from '@/components/SimpleHome';

/**
 * The home page flow:
 *
 *   simple ──lamp──▶ loading (the desk loads, hidden, behind the page) ──▶ desk
 *     ▲                                                                       │
 *     └──────────────────── sticky notes / `simple` ──────────────────────────┘
 *
 * Every visit opens on the simple site. Its lamp warms up while the desk
 * loads, then the desk fades in over the page. Once loaded the desk stays
 * mounted (just hidden), so moving between the two is instant and remembers
 * where you were: the desk's lid, parts, lamp and terminal, and the simple
 * page's scroll position.
 */

type Stage = 'simple' | 'loading' | 'desk';

/** How long the desk takes to dissolve into the simple site (matches `desk-leave`). */
const LEAVE_MS = 700;
/** How long the lamp's bubble says the desk failed to load. */
const ERROR_MS = 5000;

export default function HomeExperience() {
  const [stage, setStage] = useState<Stage>('simple');
  const [deskLoaded, setDeskLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(false);
  // leaving the desk for the simple site: the desk fades and blurs away over the page first
  const [leaving, setLeaving] = useState(false);
  const leaveTimer = useRef<number | null>(null);
  const errorTimer = useRef<number | null>(null);

  // the desk covers the window; the page underneath shouldn't scroll
  const covering = stage === 'desk';
  useEffect(() => {
    if (!covering) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previous;
    };
  }, [covering]);

  useEffect(() => () => {
    if (leaveTimer.current) window.clearTimeout(leaveTimer.current);
    if (errorTimer.current) window.clearTimeout(errorTimer.current);
  }, []);

  const enter = useCallback(() => {
    setError(false);
    if (deskLoaded) {
      setStage('desk');
      return;
    }
    setProgress(0);
    setStage('loading');
  }, [deskLoaded]);
  const ready = useCallback(() => {
    setDeskLoaded(true);
    setProgress(1);
    setStage('desk');
  }, []);
  const simple = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStage('simple');
      return;
    }
    // the simple page is already underneath; the desk dissolves off it
    setLeaving(true);
    leaveTimer.current = window.setTimeout(() => {
      leaveTimer.current = null;
      setLeaving(false);
      setStage('simple');
    }, LEAVE_MS);
  }, []);
  const failed = useCallback(() => {
    setStage('simple');
    setError(true);
    errorTimer.current = window.setTimeout(() => setError(false), ERROR_MS);
  }, []);

  const inSimple = stage === 'simple';
  const loading = stage === 'loading';

  return (
    <>
      {/* underneath the desk while in 3D: out of reach, but keeps its scroll position */}
      <div inert={stage === 'desk'} aria-hidden={stage === 'desk'}>
        <SimpleHome onEnter3D={enter} loading={loading ? progress : null} error={error} />
      </div>
      {/* hidden while on the simple page; hiding it also pauses its rendering and keyboard */}
      {deskLoaded || loading ? (
        // fixed like the desk itself, so its fade and blur don't collapse the desk's own fixed box
        <div
          hidden={inSimple}
          inert={loading}
          className={`fixed inset-0 z-[60] ${
            loading
              ? 'pointer-events-none opacity-0'
              : leaving
                ? 'pointer-events-none animate-[desk-leave_0.7s_cubic-bezier(0.4,0,0.2,1)_forwards]'
                : 'motion-safe:animate-[desk-enter_0.6s_ease-out]'
          }`}
        >
          <DeskHero onSimple={simple} onProgress={setProgress} onReady={ready} onError={failed} />
        </div>
      ) : null}
    </>
  );
}
