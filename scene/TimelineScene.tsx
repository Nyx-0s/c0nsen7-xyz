'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { EXPERIENCE } from '@/data/experience';
import { useSectionNear } from './section-visibility';
import { SECTIONS } from '@/lib/sections';
import { scrollState } from '@/lib/signals';

/* The Timeline — a serpentine path with station markers. The DOM
   mirror highlights the entry nearest the scroll position; here the
   markers simply pulse along the route. */

const Z = SECTIONS[6].z;

export default function TimelineScene() {
  const near = useSectionNear(6);
  const markers = useRef<(THREE.Mesh | null)[]>([]);

  const curve = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const n = Math.max(4, EXPERIENCE.length);
    for (let i = 0; i < n * 4; i++) {
      const t = i / (n * 4 - 1);
      pts.push(
        new THREE.Vector3(
          Math.sin(t * Math.PI * 2.2) * 3.4,
          3.4 - t * 6.8,
          Math.cos(t * Math.PI * 1.4) * 1.6,
        ),
      );
    }
    return new THREE.CatmullRomCurve3(pts);
  }, []);

  const tube = useMemo(
    () => new THREE.TubeGeometry(curve, 120, 0.022, 6, false),
    [curve],
  );

  const markerPositions = useMemo(
    () =>
      EXPERIENCE.map((_, i) =>
        curve.getPointAt((i + 0.5) / Math.max(1, EXPERIENCE.length)),
      ),
    [curve],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    markers.current.forEach((m, i) => {
      if (!m) return;
      const pulse = 1 + Math.sin(t * 1.6 - i * 0.9) * 0.14;
      m.scale.setScalar(pulse);
    });
  });

  if (!near) return null;

  return (
    <group position={[1.5, 0.6, Z]}>
      <mesh geometry={tube}>
        <meshStandardMaterial color="#78716c" roughness={0.5} metalness={0.5} />
      </mesh>

      {markerPositions.map((p, i) => (
        <group key={i} position={p}>
          <mesh
            ref={(el) => {
              markers.current[i] = el;
            }}
          >
            <octahedronGeometry args={[0.22, 0]} />
            <meshStandardMaterial
              color="#1c1917"
              roughness={0.35}
              metalness={0.6}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.42, 0.012, 6, 48]} />
            <meshStandardMaterial color="#a8a29e" roughness={0.4} metalness={0.6} />
          </mesh>
        </group>
      ))}

      {/* origin and terminus plates */}
      <mesh position={[0, 4.1, 0]}>
        <boxGeometry args={[1.4, 0.06, 1.4]} />
        <meshStandardMaterial color="#c4c0b8" roughness={0.8} metalness={0.06} />
      </mesh>
      <mesh position={[0, -4.1, 0]}>
        <boxGeometry args={[1.4, 0.06, 1.4]} />
        <meshStandardMaterial color="#c4c0b8" roughness={0.8} metalness={0.06} />
      </mesh>
    </group>
  );
}
