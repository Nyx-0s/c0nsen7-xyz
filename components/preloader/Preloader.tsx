'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { signals } from '@/lib/signals';
import { uiStore } from '@/lib/ui-store';
import { ambient } from '@/lib/audio';

/* The boot sequence. The visitor does not load a page — they
   initialize a system. Telemetry parses, the core collapses inward,
   the camera passes through its center, and the world behind is
   revealed by an aperture opening — no fade. */

const PRIMES = ['01', '04', '07', '11', '17', '23'];
const BOOT_MS = 2600;

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const topHalf = useRef<HTMLDivElement>(null);
  const bottomHalf = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const pct = useRef<HTMLSpanElement>(null);
  const telemetryRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const duration = reduced ? 500 : BOOT_MS;
    const start = performance.now();
    let raf = 0;
    let teleTimer = 0;
    let finished = false;

    // telemetry: numbers being parsed, not a fake terminal
    const teleTimerId = window.setInterval(() => {
      telemetryRefs.current.forEach((el, i) => {
        if (!el) return;
        const hex = Math.floor(Math.random() * 0xffff)
          .toString(16)
          .toUpperCase()
          .padStart(4, '0');
        el.textContent = `${PRIMES[i]} · 0x${hex}`;
      });
    }, 110);
    teleTimer = teleTimerId;

    const finish = () => {
      if (finished) return;
      finished = true;

      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          uiStore.set({ booted: true });
          document.documentElement.style.removeProperty('overflow');
        },
      });

      // core collapses inward, camera passes through the center
      tl.to(signals, { collapse: 1, duration: 1.05, ease: 'power3.in' }, 0);
      tl.to(signals, { boot: 1, duration: 1.5, ease: 'power2.inOut' }, 0.35);

      // aperture: the boot shell splits and leaves — physical, no fade
      tl.to(content.current, { opacity: 0, duration: 0.3, ease: 'power1.out' }, 0);
      tl.to(
        topHalf.current,
        { yPercent: -100, duration: 1.1, ease: 'expo.inOut' },
        0.15,
      );
      tl.to(
        bottomHalf.current,
        { yPercent: 100, duration: 1.1, ease: 'expo.inOut' },
        0.15,
      );
      tl.set(root.current, { display: 'none' });
    };

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // staged ease: parse fast, settle slow — feels like loading
      const eased = t < 0.85 ? t * 1.06 : 0.9 + (t - 0.85) * 0.666;
      const p = Math.min(1, eased);
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      if (pct.current)
        pct.current.textContent = `${Math.round(p * 100)
          .toString()
          .padStart(3, '0')}%`;

      if (t >= 1) finish();
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // sound never autoplays — the toggle in the HUD arms it
    const unlock = () => ambient.disable();
    window.addEventListener('pointerdown', unlock, { once: true });

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(teleTimer);
      window.removeEventListener('pointerdown', unlock);
      gsap.killTweensOf(signals);
    };
  }, []);

  if (done) return null;

  return (
    <div className="boot" ref={root} role="status" aria-live="polite">
      <div className="boot__half boot__half--top" ref={topHalf} />
      <div className="boot__half boot__half--bottom" ref={bottomHalf} />

      <div className="boot__content" ref={content}>
        <div className="boot__row">
          <div className="boot__brand">C0NSEN7.XYZ</div>
          <div className="mono boot__status">System initializing</div>
        </div>

        <div className="boot__pct">
          <span ref={pct}>000%</span>
        </div>

        <div className="boot__row">
          <div className="mono boot__status">
            Identity core — loading geometry
          </div>
          <div className="boot__telemetry">
            {PRIMES.map((p, i) => (
              <div
                key={p}
                ref={(el) => {
                  telemetryRefs.current[i] = el;
                }}
              >
                {p} · 0x0000
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="boot__bar">
        <div className="boot__bar-fill" ref={bar} />
      </div>
    </div>
  );
}
