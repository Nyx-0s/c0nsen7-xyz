'use client';

import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Lightformer, Environment as DreiEnvironment } from '@react-three/drei';
import { scrollState, signals } from '@/lib/signals';
import { camKeyAt, SECTION_COUNT } from '@/lib/sections';

/* Atmosphere: background + fog choreography, plus a locally-rendered
   environment map (Lightformers — no network fetches) for the metal. */

const BOOT_BG = new THREE.Color('#1a050b');
const WORLD_BG = new THREE.Color('#f4ecdf');
const FOCUS_BG = new THREE.Color('#e9d8cf');
const DUSK_BG = new THREE.Color('#e6c9c1');

export default function Atmosphere() {
  const { scene } = useThree();
  const fog = useRef<THREE.FogExp2 | null>(null);
  const bg = useMemo(() => WORLD_BG.clone(), []);
  const fogColor = useMemo(() => new THREE.Color('#f4ecdf'), []);
  const targetBg = useMemo(() => WORLD_BG.clone(), []);
  const targetFogColor = useMemo(() => new THREE.Color('#f4ecdf'), []);

  useMemo(() => {
    const f = new THREE.FogExp2('#f4ecdf', 0.036);
    scene.fog = f;
    fog.current = f;
    scene.background = bg;
  }, [scene, bg]);

  useFrame(({ clock }, dtRaw) => {
    const dt = Math.min(dtRaw, 1 / 20);
    const f = scrollState.progress * (SECTION_COUNT - 1);
    const i = Math.min(SECTION_COUNT - 2, Math.max(0, Math.floor(f)));
    const t = f - i;

    const a = camKeyAt(i);
    const b = camKeyAt(i + 1);
    const density = THREE.MathUtils.lerp(a.fog, b.fog, t);

    // boot: dark void that opens into the warm world
    targetBg.copy(BOOT_BG).lerp(WORLD_BG, smooth01(signals.boot));
    // project focus: the environment shifts a half-step warmer
    targetBg.lerp(FOCUS_BG, signals.focus * 0.85);
    // sunset scroll: the world deepens toward dusk with progress
    targetBg.lerp(DUSK_BG, scrollState.progress * 0.45);

    targetFogColor
      .copy(BOOT_BG)
      .lerp(WORLD_BG, smooth01(signals.boot))
      .lerp(FOCUS_BG, signals.focus * 0.6)
      .lerp(DUSK_BG, scrollState.progress * 0.35);

    bg.lerp(targetBg, 1 - Math.exp(-3 * dt));
    fogColor.lerp(targetFogColor, 1 - Math.exp(-3 * dt));

    if (fog.current) {
      fog.current.color.copy(fogColor);
      const targetDensity = density * THREE.MathUtils.lerp(1.9, 1, smooth01(signals.boot));
      fog.current.density = THREE.MathUtils.lerp(
        fog.current.density,
        targetDensity,
        1 - Math.exp(-2.5 * dt),
      );
    }
  });

  return (
    <DreiEnvironment resolution={128} frames={1}>
      {/* a small studio, rendered locally — brushed metal needs
          something to reflect besides flat white */}
      <Lightformer intensity={1.1} position={[0, 5, -9]} scale={[10, 10, 1]} />
      <Lightformer intensity={0.6} position={[-6, 1, -4]} scale={[6, 2, 1]} />
      <Lightformer
        intensity={0.9}
        position={[6, 2, 2]}
        rotation-y={Math.PI / 2}
        scale={[8, 2, 1]}
      />
      <Lightformer
        intensity={0.4}
        position={[0, -4, 4]}
        rotation-x={Math.PI / 2}
        scale={[10, 10, 1]}
      />
    </DreiEnvironment>
  );
}

function smooth01(t: number) {
  const c = Math.min(1, Math.max(0, t));
  return c * c * (3 - 2 * c);
}
