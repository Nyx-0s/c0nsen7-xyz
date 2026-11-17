'use client';

import { useStore } from '@/lib/mini-store';
import { uiStore } from '@/lib/ui-store';

/** Mount a scene only while its section is near the camera —
    distant rooms cost nothing. */
export function useSectionNear(index: number, span = 1): boolean {
  const { activeSection } = useStore(uiStore);
  return Math.abs(activeSection - index) <= span;
}
