'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { scrollState } from './signals';
import { uiStore } from './ui-store';

let lenis: Lenis | null = null;

export function getLenis() {
  return lenis;
}

export function scrollToSection(index: number, total: number) {
  if (!lenis) return;
  const target = (index / (total - 1)) * lenis.limit;
  lenis.scrollTo(target, {
    duration: 2.4,
    easing: (t: number) => 1 - Math.pow(1 - t, 3),
  });
}

export function useSmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const instance = new Lenis({
      lerp: reduced ? 1 : 0.085,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.4,
      smoothWheel: !reduced,
    });

    lenis = instance;
    instance.stop(); // locked until the boot sequence releases the world

    instance.on('scroll', (e: Lenis) => {
      scrollState.progress = e.limit > 0 ? e.scroll / e.limit : 0;
      scrollState.velocity = e.velocity;
    });

    let frame = 0;
    const raf = (time: number) => {
      instance.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    // release when the system boots
    const release = () => {
      if (uiStore.get().booted) instance.start();
    };
    const unsub = uiStore.subscribe(release);
    release();

    return () => {
      cancelAnimationFrame(frame);
      unsub();
      instance.destroy();
      lenis = null;
      scrollState.progress = 0;
      scrollState.velocity = 0;
    };
  }, []);
}
