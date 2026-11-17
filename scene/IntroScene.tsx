'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/* The Void — cinematic silence. A gate the camera passes through
   between the core and the world; the quote itself lives in the DOM. */

export default function IntroScene() {
  const gate = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!gate.current) return;
    const t = clock.elapsedTime;
    gate.current.rotation.z = t * 0.05;
    const s = 1 + Math.sin(t * 0.3) * 0.012;
    gate.current.scale.setScalar(s);
  });

  return (
    <group>
      {/* the gate: a thin aperture on the path between core and world */}
      <mesh ref={gate} position={[0, 0, -16]} rotation={[0, 0, 0]}>
        <torusGeometry args={[7.5, 0.03, 8, 220]} />
        <meshStandardMaterial
          color="#78716c"
          roughness={0.4}
          metalness={0.6}
          transparent
          opacity={0.5}
        />
      </mesh>
      <mesh position={[0, 0, -16]} rotation={[0, 0, Math.PI / 4]}>
        <torusGeometry args={[9.4, 0.012, 6, 220]} />
        <meshStandardMaterial
          color="#a8a29e"
          roughness={0.5}
          metalness={0.5}
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  );
}
