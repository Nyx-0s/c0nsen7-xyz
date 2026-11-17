'use client';

import { useEffect } from 'react';
import { pointerState } from './signals';

/** Tracks normalized pointer position + velocity. Fast movement
    increases `speed`, which the camera rig uses to lag behind input —
    the system appears to be *processing* the motion. */
export function usePointerTrack() {
  useEffect(() => {
    let lastX = window.innerWidth / 2;
    let lastY = window.innerHeight / 2;
    let lastT = performance.now();

    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      const dt = Math.max(8, now - lastT);
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const dist = Math.hypot(dx, dy);
      const v = (dist / dt) * 1000; // px/s

      pointerState.px = e.clientX;
      pointerState.py = e.clientY;
      pointerState.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerState.y = -((e.clientY / window.innerHeight) * 2 - 1);
      // velocity with decay — spikes on flicks, settles on stillness
      pointerState.speed = Math.min(4000, pointerState.speed * 0.72 + v * 0.38);

      lastX = e.clientX;
      lastY = e.clientY;
      lastT = now;
    };

    const decay = () => {
      pointerState.speed *= 0.92;
      requestAnimationFrame(decay);
    };
    let decayFrame = requestAnimationFrame(decay);

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(decayFrame);
    };
  }, []);
}
