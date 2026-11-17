/* The world is one continuous tunnel along -Z.
   Each section owns a slice of scroll and an anchor in space.
   The camera rig interpolates between keyframes — no page changes. */

export type SectionId =
  | 'intro'
  | 'hero'
  | 'about'
  | 'capabilities'
  | 'projects'
  | 'research'
  | 'experience'
  | 'credentials'
  | 'contact'
  | 'exit';

export interface SectionDef {
  id: SectionId;
  /** menu index label, if navigable */
  index: number | null;
  name: string;
  /** world anchor depth */
  z: number;
  /** camera offset from anchor */
  cam: [number, number, number];
  /** look-at offset from anchor */
  look: [number, number, number];
  /** fog density at this keyframe */
  fog: number;
  /** fov at this keyframe */
  fov: number;
}

export const SPACING = 46;

export const SECTIONS: SectionDef[] = [
  {
    id: 'intro',
    index: null,
    name: 'The Void',
    z: 0,
    cam: [0, 0.4, 16],
    look: [0, 0, -2],
    fog: 0.052,
    fov: 44,
  },
  {
    id: 'hero',
    index: null,
    name: 'Identity Core',
    z: -SPACING,
    cam: [1.6, 0.6, 13.5],
    look: [0, 0.2, 0],
    fog: 0.036,
    fov: 42,
  },
  {
    id: 'about',
    index: 1,
    name: 'About',
    z: -SPACING * 2,
    cam: [7.5, 3.2, 15],
    look: [0, 1.2, 0],
    fog: 0.034,
    fov: 42,
  },
  {
    id: 'capabilities',
    index: 2,
    name: 'Systems',
    z: -SPACING * 3,
    cam: [0, 1.5, 21],
    look: [0, 0.4, 0],
    fog: 0.03,
    fov: 46,
  },
  {
    id: 'projects',
    index: 3,
    name: 'Projects',
    z: -SPACING * 4,
    cam: [0, 1.2, 19],
    look: [0, 0.6, 0],
    fog: 0.032,
    fov: 44,
  },
  {
    id: 'research',
    index: null,
    name: 'Research Graph',
    z: -SPACING * 5,
    cam: [-4, 2, 16],
    look: [0, 0.5, 0],
    fog: 0.036,
    fov: 42,
  },
  {
    id: 'experience',
    index: 4,
    name: 'Experience',
    z: -SPACING * 6,
    cam: [5.5, 2.4, 16],
    look: [-1, 0.8, 0],
    fog: 0.034,
    fov: 42,
  },
  {
    id: 'credentials',
    index: 5,
    name: 'Credentials',
    z: -SPACING * 7,
    cam: [-5.5, 1.8, 16],
    look: [1, 0.6, 0],
    fog: 0.034,
    fov: 42,
  },
  {
    id: 'contact',
    index: 6,
    name: 'Contact',
    z: -SPACING * 8,
    cam: [0, 0.5, 15],
    look: [0, 0.4, 0],
    fog: 0.042,
    fov: 40,
  },
  {
    id: 'exit',
    index: null,
    name: 'End State',
    z: -SPACING * 9,
    cam: [0, 11, 54],
    look: [0, 0, -14],
    fog: 0.02,
    fov: 50,
  },
];

export const SECTION_COUNT = SECTIONS.length;

/** anchor world position for a section index */
export function anchorOf(index: number): [number, number, number] {
  return [0, 0, SECTIONS[index].z];
}

/** absolute camera keyframe for a section index */
export function camKeyAt(index: number): {
  pos: [number, number, number];
  look: [number, number, number];
  fog: number;
  fov: number;
} {
  const s = SECTIONS[index];
  return {
    pos: [s.cam[0], s.cam[1], s.z + s.cam[2]],
    look: [s.look[0], s.look[1], s.z + s.look[2]],
    fog: s.fog,
    fov: s.fov,
  };
}

export function sectionAtProgress(progress: number): number {
  const f = progress * (SECTION_COUNT - 1);
  return Math.min(SECTION_COUNT - 1, Math.max(0, Math.round(f)));
}

/** scroll fraction (0..1) that centers a section — used by the menu */
export function progressForSection(index: number): number {
  return index / (SECTION_COUNT - 1);
}
