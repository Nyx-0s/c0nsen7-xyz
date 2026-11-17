'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSectionNear } from './section-visibility';
import { SECTIONS } from '@/lib/sections';
import { uiStore } from '@/lib/ui-store';

/* The Graph — research threads as a constellation inside a faint
   machined cage. Hovering a thread node reports it to the DOM layer. */

const Z = SECTIONS[5].z;

const THREADS = [
  { id: 't1', name: 'Vulnerability mechanics' },
  { id: 't2', name: 'Behavioral signal analysis' },
  { id: 't3', name: 'Consent as a primitive' },
  { id: 't4', name: 'Agentic failure modes' },
  { id: 't5', name: 'Detection methodology' },
  { id: 't6', name: 'System recovery patterns' },
];

export default function ResearchScene() {
  const near = useSectionNear(5);
  const group = useRef<THREE.Group>(null);
  const cage = useRef<THREE.LineSegments>(null);

  const nodes = useMemo(() => {
    const pts: THREE.Vector3[] = [new THREE.Vector3(0, 0, 0)];
    for (let i = 1; i < 22; i++) {
      const r = 1.8 + (i % 5) * 0.9;
      const theta = i * 2.399963; // golden angle
      const phi = Math.acos(1 - (2 * (i + 0.5)) / 22);
      pts.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi) * 0.75,
          r * Math.sin(phi) * Math.sin(theta),
        ),
      );
    }
    return pts;
  }, []);

  const edges = useMemo(() => {
    const seg: number[] = [];
    for (let i = 1; i < nodes.length; i++) {
      const parent = Math.floor(i / 2); // tree backbone
      seg.push(...nodes[i].toArray(), ...nodes[parent].toArray());
      if (i > 3 && i % 3 === 0) {
        const cross = (i * 7) % nodes.length;
        if (cross !== i) seg.push(...nodes[i].toArray(), ...nodes[cross].toArray());
      }
    }
    return new THREE.BufferGeometry().setAttribute(
      'position',
      new THREE.Float32BufferAttribute(seg, 3),
    );
  }, [nodes]);

  const cageGeo = useMemo(
    () => new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(5.4, 1)),
    [],
  );

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = clock.elapsedTime * 0.06;
      group.current.rotation.x = Math.sin(clock.elapsedTime * 0.05) * 0.1;
    }
    if (cage.current) cage.current.rotation.y = -clock.elapsedTime * 0.02;
  });

  if (!near) return null;

  const setHover = (id: string | null) => {
    uiStore.set({ hoverKind: id ? 'research' : null, hoverId: id });
  };

  return (
    <group position={[0, 0.5, Z]}>
      <group ref={group}>
        <lineSegments geometry={edges}>
          <lineBasicMaterial color="#a8a29e" transparent opacity={0.28} depthWrite={false} />
        </lineSegments>

        {nodes.map((p, i) => {
          const thread = i > 0 && i <= THREADS.length ? THREADS[i - 1] : null;
          return (
            <mesh
              key={i}
              position={p}
              scale={i === 0 ? 1.6 : 1}
              onPointerOver={(e) => {
                e.stopPropagation();
                if (thread) setHover(thread.id);
              }}
              onPointerOut={() => setHover(null)}
            >
              <icosahedronGeometry args={[i === 0 ? 0.34 : 0.13, 0]} />
              <meshStandardMaterial
                color={i === 0 ? '#1c1917' : thread ? '#57534e' : '#a8a29e'}
                roughness={0.45}
                metalness={0.5}
              />
            </mesh>
          );
        })}
      </group>

      <lineSegments ref={cage} geometry={cageGeo}>
        <lineBasicMaterial color="#78716c" transparent opacity={0.09} depthWrite={false} />
      </lineSegments>
    </group>
  );
}
