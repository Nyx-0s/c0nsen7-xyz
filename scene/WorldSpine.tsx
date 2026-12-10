'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { SECTION_COUNT, SPACING } from '@/lib/sections';

/* The spine: one hairline running the length of the world beneath the
   camera path. You rarely see it up close — it exists so the final
   pull-back reads as one continuous system, not disconnected rooms. */

export default function WorldSpine() {
  const geometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= 64; i++) {
      const t = i / 64;
      const z = 14 - t * ((SECTION_COUNT - 1) * SPACING + 30);
      points.push(new THREE.Vector3(Math.sin(t * 9) * 1.2, -5.2, z));
    }
    const curve = new THREE.CatmullRomCurve3(points);
    const geo = new THREE.TubeGeometry(curve, 160, 0.03, 6, false);
    return geo;
  }, []);

  const markers = useMemo(() => {
    const list: { pos: [number, number, number]; rot: [number, number, number] }[] = [];
    for (let i = 0; i < SECTION_COUNT; i++) {
      const z = -i * SPACING;
      list.push({
        pos: [((i % 3) - 1) * 3.2, -5.2, z],
        rot: [Math.PI / 4, i * 0.5, Math.PI / 4],
      });
    }
    return list;
  }, []);

  return (
    <group>
      <mesh geometry={geometry}>
        <meshBasicMaterial
          color="#8e6a6a"
          transparent
          opacity={0.24}
          depthWrite={false}
        />
      </mesh>
      {markers.map((m, i) => (
        <mesh key={i} position={m.pos} rotation={m.rot}>
          <octahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial color="#b3968c" roughness={0.5} metalness={0.4} />
        </mesh>
      ))}
    </group>
  );
}
