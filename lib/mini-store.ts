'use client';

import { useSyncExternalStore } from 'react';

/* A deliberately tiny state container — event-driven state only.
   Per-frame values live in lib/signals.ts to keep React out of the loop. */

export function createStore<T extends Record<string, unknown>>(initial: T) {
  let state = initial;
  const listeners = new Set<() => void>();

  return {
    get: () => state,
    set(patch: Partial<T>) {
      let changed = false;
      for (const key in patch) {
        if (state[key] !== patch[key as keyof T]) {
          changed = true;
          break;
        }
      }
      if (!changed) return;
      state = { ...state, ...patch };
      listeners.forEach((l) => l());
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

export type Store<T extends Record<string, unknown>> = ReturnType<
  typeof createStore<T>
>;

export function useStore<T extends Record<string, unknown>>(
  store: Store<T>,
): T {
  return useSyncExternalStore(store.subscribe, store.get, store.get);
}
