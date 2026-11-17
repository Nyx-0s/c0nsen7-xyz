'use client';

import { useEffect, useRef, useState } from 'react';
import { useStore } from '@/lib/mini-store';
import { uiStore } from '@/lib/ui-store';

/* The cursor is an instrument, not a follower: a haloed dot and a
   reticle that lags behind with inertia, expanding and labeling
   itself per context. It must read on the off-white world AND on the
   dark boot screen — the dot carries a light halo, the reticle a
   light under-stroke, so contrast holds on both. Position is
   state-driven so React re-renders never reset its visibility. */

const LABELS: Record<string, string> = {
  core: 'Explore',
  node: 'Inspect',
  project: 'View',
  research: 'Open',
  link: 'Open',
};

export default function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const { hoverKind } = useStore(uiStore);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine) return;

    // visible from the first frame — never depend on a pointer event
    setLive(true);

    const x = window.innerWidth / 2;
    const y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let tx = x;
    let ty = y;
    let dx = x;
    let dy = y;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const loop = () => {
      // dot: near-instant; reticle: weighted inertia that thickens
      // with speed — it reads as processing, not as lag
      dx += (tx - dx) * 0.9;
      dy += (ty - dy) * 0.9;
      const lag = 0.16 - Math.min(0.08, Math.hypot(tx - rx, ty - ry) / 900);
      rx += (tx - rx) * lag;
      ry += (ty - ry) * lag;

      // centering lives in the inline transform, or it gets overridden
      if (dot.current)
        dot.current.style.transform = `translate(${dx}px, ${dy}px) translate(-50%, -50%)`;
      if (ring.current)
        ring.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      if (label.current)
        label.current.style.transform = `translate(${rx}px, ${ry}px)`;

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  const active = hoverKind !== null;

  return (
    <div
      className={`cursor${live ? ' is-live' : ''}${active ? ' is-active' : ''}`}
      ref={root}
      aria-hidden="true"
    >
      <div className="cursor__dot" ref={dot} />
      <div className="cursor__ring" ref={ring}>
        <svg viewBox="0 0 46 46">
          {/* light under-stroke keeps the reticle legible on dark */}
          <circle
            className="cursor__halo"
            cx="23"
            cy="23"
            r="20"
            strokeWidth="3.5"
          />
          <circle cx="23" cy="23" r="20" strokeWidth="1" />
          <g className="cursor__ticks">
            <line x1="23" y1="0" x2="23" y2="6" strokeWidth="1" />
            <line x1="23" y1="40" x2="23" y2="46" strokeWidth="1" />
            <line x1="0" y1="23" x2="6" y2="23" strokeWidth="1" />
            <line x1="40" y1="23" x2="46" y2="23" strokeWidth="1" />
          </g>
        </svg>
      </div>
      <div className="cursor__label" ref={label}>
        {hoverKind ? LABELS[hoverKind] ?? '' : ''}
      </div>
    </div>
  );
}
