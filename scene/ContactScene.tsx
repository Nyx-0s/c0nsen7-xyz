'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSectionNear } from './section-visibility';
import { SECTIONS } from '@/lib/sections';

/* The Exit — a gate you arrive at head-on. Inside it, a slow counter-
   rotating core: the system still running after you leave. */

const Z = SECTIONS[8].z;

export default function ContactScene() {
  const near = useSectionNear(8);
  const outer = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (outer.current) outer.current.rotation.z = t * 0.05;
    if (inner.current) inner.current.rotation.z = -t * 0.08;
    if (core.current) {
      core.current.rotation.y = t * 0.16;
      core.current.rotation.x = Math.sin(t * 0.12) * 0.3;
    }
  });

  if (!near) return null;

  return (
    <group position={[0, 0.5, Z]}>
      <mesh ref={outer}>
        <torusGeometry args={[5.4, 0.045, 8, 200]} />
        <meshStandardMaterial color="#57534e" roughness={0.35} metalness={0.75} />
      </mesh>
      <mesh ref={inner}>
        <torusGeometry args={[4.6, 0.016, 8, 200]} />
        <meshStandardMaterial color="#a8a29e" roughness={0.4} metalness={0.7} />
      </mesh>

      {/* fiducials around the gate */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * 5.4, Math.sin(a) * 5.4, 0]}
            rotation={[0, 0, a]}
          >
            <boxGeometry args={[0.22, 0.06, 0.06]} />
            <meshStandardMaterial color="#78716c" roughness={0.5} metalness={0.5} />
          </mesh>
        );
      })}

      <mesh ref={core}>
        <icosahedronGeometry args={[0.62, 1]} />
        <meshStandardMaterial color="#1c1917" roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.7, 24, 24]} />
        <meshStandardMaterial
          color="#b9b5ad"
          wireframe
          transparent
          opacity={0.16}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
