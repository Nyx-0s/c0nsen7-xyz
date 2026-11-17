'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CREDENTIALS } from '@/data/credentials';
import { useSectionNear } from './section-visibility';
import { SECTIONS } from '@/lib/sections';
import { uiStore } from '@/lib/ui-store';

/* The Evidence — certification records as thin proof plates in a
   measured grid. Empty on purpose if the record set is empty: the
   section says so instead of faking density. */

const Z = SECTIONS[7].z;

export default function CredentialsScene() {
  const near = useSectionNear(7);
  const plates = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    plates.current.forEach((m, i) => {
      if (!m) return;
      m.rotation.y = Math.sin(t * 0.3 + i * 0.7) * 0.16;
      m.rotation.x = Math.cos(t * 0.22 + i * 0.5) * 0.07;
      m.position.y = (m.userData.baseY as number) + Math.sin(t * 0.35 + i) * 0.06;
    });
  });

  if (!near) return null;

  const cols = 3;
  const items = CREDENTIALS.length
    ? CREDENTIALS
    : [{ id: 'empty', name: 'Record set empty', issuer: 'Index', ref: '—' }];

  return (
    <group position={[-1.5, 0.8, Z]}>
      {items.map((c, i) => {
        const x = (i % cols) * 2.4 - ((cols - 1) * 2.4) / 2;
        const y = -Math.floor(i / cols) * 2.1 + 1.2;
        return (
          <mesh
            key={c.id}
            ref={(el) => {
              plates.current[i] = el;
              if (el) el.userData.baseY = y;
            }}
            position={[x, y, (i % 2) * 0.5]}
            onPointerOver={(e) => {
              e.stopPropagation();
              uiStore.set({ hoverKind: 'link', hoverId: c.id });
            }}
            onPointerOut={() =>
              uiStore.set({ hoverKind: null, hoverId: null })
            }
          >
            <boxGeometry args={[1.9, 1.3, 0.05]} />
            <meshStandardMaterial
              color="#e3e0da"
              roughness={0.35}
              metalness={0.18}
            />
          </mesh>
        );
      })}
    </group>
  );
}
