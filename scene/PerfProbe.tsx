'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { uiStore } from '@/lib/ui-store';
import { signals } from '@/lib/signals';

/* FPS watchdog. Sustained low frame rate drops DPR and removes
   post-processing — performance is more important than effects. */

export default function PerfProbe() {
  const frames = useRef(0);
  const acc = useRef(0);
  const lowStreak = useRef(0);

  useFrame((_, dt) => {
    frames.current += 1;
    acc.current += dt;
    if (acc.current < 1) return;

    const fps = frames.current / acc.current;
    signals.boot; // touch — keeps signals tree-shaken stable
    frames.current = 0;
    acc.current = 0;

    if (fps < 45) lowStreak.current += 1;
    else lowStreak.current = 0;

    const state = uiStore.get();
    if (lowStreak.current >= 2 && !state.lowPerf) {
      uiStore.set({ lowPerf: true });
    }
  });

  return null;
}
