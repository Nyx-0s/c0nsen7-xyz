'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ContactShadows } from '@react-three/drei';
import { useSectionNear } from './section-visibility';
import { SECTIONS } from '@/lib/sections';

/* The Architect — a brutalist section: platform, columns of unequal
   height, one cantilever, a floating roof slab. Concrete matte;
   nothing glows. */

const Z = SECTIONS[2].z;

const COLUMNS: { x: number; z: number; h: number; w: number }[] = [
  { x: -3.4, z: -1.6, h: 5.6, w: 0.62 },
  { x: -1.2, z: 1.2, h: 4.2, w: 0.5 },
  { x: 0.9, z: -1.1, h: 6.4, w: 0.72 },
  { x: 3.1, z: 0.9, h: 3.6, w: 0.46 },
  { x: 4.8, z: -1.9, h: 5.0, w: 0.56 },
];

export default function AboutScene() {
  const near = useSectionNear(2);
  const float = useRef<THREE.Mesh>(null);
  const gyro = useRef<THREE.Mesh>(null);

  const concrete = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#d8d5cf',
        roughness: 0.94,
        metalness: 0.02,
      }),
    [],
  );
  const darkConcrete = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#8d8880',
        roughness: 0.9,
        metalness: 0.05,
      }),
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (float.current) {
      float.current.position.y = 7.6 + Math.sin(t * 0.24) * 0.16;
      float.current.rotation.y = Math.sin(t * 0.07) * 0.05;
    }
    if (gyro.current) {
      gyro.current.rotation.x = t * 0.14;
      gyro.current.rotation.y = t * 0.1;
    }
  });

  if (!near) return null;

  return (
    <group position={[0, 0, Z]}>
      {/* platform */}
      <mesh position={[0, -2.2, 0]} material={concrete}>
        <boxGeometry args={[13, 0.5, 9]} />
      </mesh>
      <mesh position={[0, -2.62, 0]} material={darkConcrete}>
        <boxGeometry args={[13.6, 0.34, 9.6]} />
      </mesh>

      {COLUMNS.map((c, i) => (
        <mesh
          key={i}
          position={[c.x, -1.95 + c.h / 2, c.z]}
          material={concrete}
        >
          <boxGeometry args={[c.w, c.h, c.w]} />
        </mesh>
      ))}

      {/* cantilever */}
      <mesh position={[1.4, 4.4, 0]} rotation={[0, 0, -0.028]} material={concrete}>
        <boxGeometry args={[12.4, 0.44, 2.2]} />
      </mesh>

      {/* floating roof plane */}
      <mesh ref={float} position={[0, 7.6, 0]} material={darkConcrete}>
        <boxGeometry args={[7.5, 0.24, 5.2]} />
      </mesh>

      {/* instrument: slow gyroscope above the structure */}
      <mesh ref={gyro} position={[2.4, 6.1, 1.4]}>
        <torusGeometry args={[0.9, 0.02, 8, 90]} />
        <meshStandardMaterial color="#57534e" roughness={0.35} metalness={0.85} />
      </mesh>

      <ContactShadows
        position={[0, -1.93, 0]}
        scale={18}
        blur={2.6}
        opacity={0.42}
        far={9}
        resolution={256}
        color="#3f3a34"
      />
    </group>
  );
}
