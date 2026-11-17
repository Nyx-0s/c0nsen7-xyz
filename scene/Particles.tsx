'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '@/lib/signals';
import { SECTION_COUNT, SPACING } from '@/lib/sections';

/* Ambient dust through the whole tunnel. Density is perceptual:
   scroll velocity widens the points and lifts opacity, so moving
   through the world kicks up the environment. */

const COUNT = 900;

export default function Particles() {
  const mat = useRef<THREE.PointsMaterial>(null);

  const geometry = useMemo(() => {
    const positions = new Float32Array(COUNT * 3);
    const spread = SECTION_COUNT * SPACING;
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 46;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = 20 - Math.random() * (spread + 40);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame(({ clock }) => {
    if (!mat.current) return;
    const v = Math.min(1, Math.abs(scrollState.velocity) * 0.04);
    mat.current.opacity = THREE.MathUtils.lerp(
      mat.current.opacity,
      0.22 + v * 0.3,
      0.06,
    );
    mat.current.size = 0.055 + v * 0.05 + Math.sin(clock.elapsedTime * 0.4) * 0.004;
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        ref={mat}
        color="#57534e"
        size={0.06}
        sizeAttenuation
        transparent
        opacity={0.22}
        depthWrite={false}
      />
    </points>
  );
}
