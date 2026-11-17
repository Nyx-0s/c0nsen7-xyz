'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { EffectComposer, Vignette, Noise } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';

import Lighting from './Lighting';
import Atmosphere from './Atmosphere';
import CameraRig from './CameraRig';
import Particles from './Particles';
import PerfProbe from './PerfProbe';
import WorldSpine from './WorldSpine';
import IntroScene from './IntroScene';
import HeroScene from './HeroScene';
import AboutScene from './AboutScene';
import NetworkScene from './NetworkScene';
import ProjectScene from './ProjectScene';
import ResearchScene from './ResearchScene';
import TimelineScene from './TimelineScene';
import CredentialsScene from './CredentialsScene';
import ContactScene from './ContactScene';

import { useStore } from '@/lib/mini-store';
import { uiStore } from '@/lib/ui-store';
import { scrollState } from '@/lib/signals';
import { SECTION_COUNT, sectionAtProgress } from '@/lib/sections';

/* The World. One canvas, one continuous space — every section lives
   at a depth inside it. UI lives in the DOM; this is the environment. */

function SectionTracker() {
  const last = useRef(0);
  useFrame(() => {
    const idx = sectionAtProgress(scrollState.progress);
    if (idx !== last.current) {
      last.current = idx;
      uiStore.set({ activeSection: idx });
    }
  });
  return null;
}

export default function World() {
  const { lowPerf } = useStore(uiStore);

  return (
    <div className="world" aria-hidden="true">
      <Canvas
        dpr={lowPerf ? [1, 1.25] : [1, 1.75]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ fov: 44, near: 0.1, far: 320, position: [0, 0.2, 3.6] }}
      >
        <Lighting />
        <Atmosphere />
        <CameraRig />
        <SectionTracker />
        <PerfProbe />

        <Particles />
        <WorldSpine />

        <IntroScene />
        <HeroScene />
        <AboutScene />
        <NetworkScene />
        <ProjectScene />
        <ResearchScene />
        <TimelineScene />
        <CredentialsScene />
        <ContactScene />

        {!lowPerf && (
          <EffectComposer>
            {/* film texture + framing, nothing more — the palette
                does the work, not glow */}
            <Noise
              premultiply
              blendFunction={BlendFunction.OVERLAY}
              opacity={0.055}
            />
            <Vignette eskil={false} offset={0.26} darkness={0.17} />
          </EffectComposer>
        )}
      </Canvas>
      <span className="sr-only">
        Interactive 3D environment representing sections {Array.from({ length: SECTION_COUNT }, (_, i) => i + 1).join(', ')}.
      </span>
    </div>
  );
}
