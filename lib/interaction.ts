'use client';

import { useEffect } from 'react';
import { uiStore } from './ui-store';

/** Global keyboard behavior: ESC closes menu / unlocks a project. */
export function useInteractionKeys() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const s = uiStore.get();
      if (s.menuOpen) uiStore.set({ menuOpen: false });
      else if (s.lockedProject) uiStore.set({ lockedProject: null });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}

/** Arms the custom cursor on precise pointers, disarms on touch. */
export function useArmCursor() {
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (fine) document.documentElement.classList.add('cursor-armed');
    return () => document.documentElement.classList.remove('cursor-armed');
  }, []);
}
