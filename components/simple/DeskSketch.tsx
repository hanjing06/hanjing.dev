'use client';

import type { CSSProperties } from 'react';
import { useId } from 'react';

const INK = '#1a1a1a';
const BLUE = '#8ecdf0';
const RED = '#c4161c';
const YELLOW = '#e0b24c';
const LIGHT = '#ffd48a';

/** The lamp's elbow: the shade sways and nods around it. */
const ELBOW: CSSProperties = { transformBox: 'view-box', transformOrigin: '80px 102px' };
const ease = (ms: number) => `${ms}ms cubic-bezier(0.34, 1.56, 0.64, 1)`;

/** Pencils standing in the cup: where each leans, how tall it is, its colour. */
const PENCILS = [
  { x: 105, lean: -12, length: 46, color: YELLOW },
  { x: 112, lean: 3, length: 54, color: RED },
  { x: 119, lean: 15, length: 42, color: BLUE },
];
/** Dust drifting in the lamp's light. */
const MOTES = [
  { x: 150, y: 140, delay: 0 },
  { x: 178, y: 158, delay: 1.3 },
  { x: 165, y: 120, delay: 2.6 },
  { x: 196, y: 136, delay: 3.4 },
];

/**
 * Line drawing of the desk on the home page: an architect's lamp over the
 * pencil case with its red label tape, a cup of pencils and a steaming mug.
 * The lamp sways a little on its own; `glow` (0 to 1) switches it on, and
 * `active` (pointed at) nods it down at the case, flickers the light on and
 * jiggles the pencils.
 */
export default function DeskSketch({ glow, active, className = '' }: { glow: number; active: boolean; className?: string }) {
  const gradient = `desk-glow-${useId().replace(/:/g, '')}`;
  const lightStyle: CSSProperties = { opacity: glow, transition: 'opacity 400ms ease' };

  return (
    <svg viewBox="0 0 340 210" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={gradient} cx="50%" cy="5%" r="95%">
          <stop offset="0%" stopColor={LIGHT} stopOpacity="0.95" />
          <stop offset="100%" stopColor={LIGHT} stopOpacity="0" />
        </radialGradient>
      </defs>

      <g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {/* the shade nods down when pointed at, and sways a little on its own */}
        <g style={{ ...ELBOW, transform: active ? 'rotate(6deg)' : 'none', transition: `transform ${ease(500)}` }}>
          <g style={ELBOW} className="motion-safe:animate-[lamp-sway_6s_ease-in-out_infinite]">
            {/* light, drawn first so the desk sits on top of it */}
            <g style={lightStyle}>
              <g className={active ? 'motion-safe:animate-[lamp-flicker_0.6s_linear]' : undefined}>
                <polygon points="137,90 169,82 268,196 108,196" fill={`url(#${gradient})`} stroke="none" />
                {MOTES.map(({ x, y, delay }) => (
                  <circle
                    key={x}
                    cx={x}
                    cy={y}
                    r="1.4"
                    fill="#c89b3c"
                    stroke="none"
                    className="motion-safe:animate-[dust-drift_4.5s_ease-in-out_infinite]"
                    style={{ animationDelay: `${delay}s` }}
                  />
                ))}
              </g>
            </g>
            <line x1="80" y1="102" x2="146" y2="54" />
            <path d="M140 48 L156 42 L170 82 L136 90 Z" fill={YELLOW} />
            <circle cx="153" cy="86" r="4" fill={LIGHT} stroke="none" style={lightStyle} />
          </g>
        </g>

        <line x1="6" y1="196" x2="334" y2="196" />

        {/* lamp: base, lower arm, elbow */}
        <ellipse cx="58" cy="191" rx="28" ry="5.5" fill="#fff" />
        <circle cx="74" cy="188" r="2" fill={RED} stroke="none" />
        <line x1="58" y1="186" x2="80" y2="104" />
        <circle cx="80" cy="102" r="4.5" fill="#fff" />

        {/* cup of pencils */}
        {PENCILS.map(({ x, lean, length, color }, i) => (
          <g key={x} transform={`translate(${x} 192) rotate(${lean})`}>
            <g
              style={{ transformBox: 'fill-box', transformOrigin: '50% 100%', animationDelay: `${i * 70}ms` }}
              className={active ? 'motion-safe:animate-[pencil-jiggle_0.5s_ease-in-out]' : undefined}
            >
              <rect x="-3" y={-length} width="6" height={length} fill={color} strokeWidth="1.5" />
              <path d={`M-3 ${-length} L0 ${-length - 8} L3 ${-length} Z`} fill="#f3dcb2" strokeWidth="1.5" />
              <path d={`M-1.1 ${-length - 5} L0 ${-length - 8} L1.1 ${-length - 5} Z`} fill={INK} stroke="none" />
            </g>
          </g>
        ))}
        <path d="M98 162 h28 l-2 34 h-24 Z" fill="#fff" />
        <line x1="99" y1="170" x2="125" y2="170" strokeWidth="1.5" />

        {/* pencil case: label tape, zipper, and its swinging pull */}
        <rect x="150" y="166" width="112" height="30" rx="7" fill={BLUE} />
        <rect x="174" y="168.5" width="60" height="5" rx="1" fill={RED} stroke="none" />
        <line x1="150" y1="176" x2="262" y2="176" />
        <g style={{ transformBox: 'fill-box', transformOrigin: '50% 0%' }} className="motion-safe:animate-[zip-swing_3.2s_ease-in-out_infinite]">
          <rect x="244" y="176" width="5" height="10" rx="1.5" fill="#fff" strokeWidth="1.5" />
        </g>

        {/* mug + steam */}
        <path d="M280 162 h32 v28 a6 6 0 0 1 -6 6 h-20 a6 6 0 0 1 -6 -6 Z" fill="#fff" />
        <path d="M312 168 a9 9 0 0 1 0 18" />
        <line x1="280" y1="172" x2="312" y2="172" stroke={BLUE} strokeWidth="3" />
        {[288, 296, 304].map((x, i) => (
          <path
            key={x}
            d={`M${x} 154 q-4 -7 0 -14 q4 -7 0 -14`}
            stroke="#9a9a9a"
            strokeWidth="1.5"
            className="motion-safe:animate-[steam_3s_ease-in-out_infinite]"
            style={{ animationDelay: `${i * 0.6}s` }}
          />
        ))}
      </g>
    </svg>
  );
}
