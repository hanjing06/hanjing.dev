'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { createFadeUp, fadeUp, pageContainer } from '@/lib/motion';
import DeskSketch from './DeskSketch';

const late = createFadeUp(0.5);

export type SimpleContentProps = {
  onEnter3D: () => void;
  /** The 3D desk's download progress (0 to 1) while it loads, otherwise null. */
  loading: number | null;
  /** The 3D desk just failed to load. */
  error: boolean;
};

/** "setting up the desk… 42%", then "almost there…" while the first frames render. */
function loadingLabel(progress: number) {
  return progress >= 0.999 ? 'almost there…' : `setting up the desk… ${Math.round(progress * 100)}%`;
}

/**
 * The home page's opening screen: name and subheader on the left, and on the
 * right a drawing of the desk whose lamp takes you into the 3D desk (a speech
 * bubble says so on arrival and on hover, and counts up while it loads). A
 * quiet "scroll" cue sends everyone else down the page.
 */
export default function SimpleContent({ onEnter3D, loading, error }: SimpleContentProps) {
  const [pointed, setPointed] = useState(false);
  // the bubble says hello once on arrival, then only while the lamp is pointed at
  const [greeting, setGreeting] = useState(false);
  useEffect(() => {
    const show = window.setTimeout(() => setGreeting(true), 1200);
    const hide = window.setTimeout(() => setGreeting(false), 4200);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, []);
  const point = (on: boolean) => {
    setPointed(on);
    if (on) warmUpDesk();
  };
  const on = { onMouseEnter: () => point(true), onMouseLeave: () => point(false), onFocus: () => point(true), onBlur: () => point(false) };

  const busy = loading !== null;
  const glow = busy ? 0.35 + 0.65 * loading : pointed ? 1 : 0;
  const message = error ? 'the 3d desk couldn’t load here.' : busy ? loadingLabel(loading) : 'Enter 3D Space.';

  return (
    <motion.div
      variants={pageContainer}
      initial="hidden"
      animate="show"
      className="site-container relative flex min-h-screen items-center justify-between gap-6"
    >
      <div>
        <motion.h1 variants={fadeUp} className="text-6xl text-black sm:text-7xl">
          Hanjing Lin
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-4 text-xl text-neutral-600 sm:text-2xl">
          embedded systems and more
        </motion.p>
      </div>

      <motion.button
        type="button"
        variants={fadeUp}
        onClick={busy ? undefined : onEnter3D}
        {...on}
        aria-label="Enter 3D Space"
        aria-busy={busy}
        className="relative flex shrink-0 flex-col items-center rounded-sm outline-none focus-visible:ring-1 focus-visible:ring-black/30"
      >
        <SpeechBubble show={pointed || greeting || busy || error}>{message}</SpeechBubble>
        <DeskSketch glow={glow} active={pointed && !busy} className="w-40 sm:w-72 md:w-96" />
      </motion.button>
      <span className="sr-only" role="status">
        {busy || error ? message : ''}
      </span>

      <motion.a
        variants={late}
        href="#experience"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-sm text-neutral-400 transition-colors duration-200 hover:text-black"
      >
        <span className="inline-block motion-safe:animate-[scroll-cue_2.4s_ease-in-out_infinite]">scroll ↓</span>
      </motion.a>
    </motion.div>
  );
}

let warmedUp = false;
/**
 * Pointing at (or tabbing to) the lamp is a good sign the visitor will go in:
 * start fetching the desk's code and model then, quietly, so it's mostly
 * there by the time they click. Both land in the browser's cache, where the
 * desk picks them up.
 */
function warmUpDesk() {
  if (warmedUp) return;
  warmedUp = true;
  void import('@/components/desk/runtime').catch(() => undefined);
  void fetch('/desk/desk.glb', { priority: 'low' } as RequestInit).catch(() => undefined);
}

/** A hand-drawn speech bubble that pops up above the lamp's shade. */
function SpeechBubble({ show, children }: { show: boolean; children: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-[calc(80%+14px)] right-[calc(54%-50px)] origin-bottom-right whitespace-nowrap rounded-2xl border-[1.5px] border-[#1a1a1a] bg-white px-4 py-2 text-base text-black transition-[opacity,scale,translate] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
        show ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-1 scale-90 opacity-0'
      }`}
    >
      {children}
      {/* tail, pointing down at the shade */}
      <svg viewBox="0 0 20 14" className="absolute -bottom-[12px] right-10 w-5" aria-hidden="true">
        <path d="M1 0 L9 12 L17 0" fill="#fff" stroke="#1a1a1a" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
