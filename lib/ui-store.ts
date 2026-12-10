'use client';

import { createStore } from './mini-store';

export type HoverKind = null | 'core' | 'node' | 'project' | 'research' | 'link';

export interface UIState extends Record<string, unknown> {
  booted: boolean;
  menuOpen: boolean;
  soundOn: boolean;
  hoverKind: HoverKind;
  hoverId: string | null;
  lockedProject: string | null;
  activeSection: number;
  lowPerf: boolean;
  galleryMode: 'arc' | 'spiral';
}

export const uiStore = createStore<UIState>({
  booted: false,
  menuOpen: false,
  soundOn: false,
  hoverKind: null,
  hoverId: null,
  lockedProject: null,
  activeSection: 0,
  lowPerf: false,
  galleryMode: 'arc',
});
