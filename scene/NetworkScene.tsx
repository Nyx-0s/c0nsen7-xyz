'use client';

import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SKILL_EDGES, SKILL_NODES } from '@/data/skills';
import { useSectionNear } from './section-visibility';
import { SECTIONS } from '@/lib/sections';
import { uiStore } from '@/lib/ui-store';

/* The Network — capabilities as physical nodes. No bars, no meters:
   structure and adjacency carry the meaning. Hovering a node lights
   its edges and surfaces its detail card at the cursor. */

const Z = SECTIONS[3].z;
const RADIUS = 7.2;

function nodePosition(i: number): THREE.Vector3 {
  const n = SKILL_NODES.length;
  const a = (i / n) * Math.PI * 2 + 0.3;
  const y = Math.sin(i * 2.3) * 1.9;
  return new THREE.Vector3(Math.cos(a) * RADIUS, y, Math.sin(a) * RADIUS * 0.62);
}

export default function NetworkScene() {
  const near = useSectionNear(3);
  const [hovered, setHovered] = useState<number | null>(null);
  const group = useRef<THREE.Group>(null);
  const nodeRefs = useRef<(THREE.Mesh | null)[]>([]);

  const positions = useMemo(
    () => SKILL_NODES.map((_, i) => nodePosition(i)),
    [],
  );

  const baseEdges = useMemo(() => {
    const pts: number[] = [];
    SKILL_EDGES.forEach(([a, b]) => {
      pts.push(...positions[a].toArray(), ...positions[b].toArray());
    });
    return new THREE.BufferGeometry().setAttribute(
      'position',
      new THREE.Float32BufferAttribute(pts, 3),
    );
  }, [positions]);

  const activeEdges = useMemo(() => {
    if (hovered === null) return null;
    const pts: number[] = [];
    SKILL_EDGES.forEach(([a, b]) => {
      if (a === hovered || b === hovered) {
        pts.push(...positions[a].toArray(), ...positions[b].toArray());
      }
    });
    return new THREE.BufferGeometry().setAttribute(
      'position',
      new THREE.Float32BufferAttribute(pts, 3),
    );
  }, [hovered, positions]);

  // satellites orbiting each node — texture without clutter
  const satellites = useMemo(() => {
    return SKILL_NODES.map((node, i) => {
      const center = positions[i];
      const count = Math.min(4, node.details.length);
      return Array.from({ length: count }, (_, s) => {
        const a = (s / count) * Math.PI * 2 + i;
        return new THREE.Vector3(
          center.x + Math.cos(a) * 1.15,
          center.y + Math.sin(a * 1.7) * 0.6,
          center.z + Math.sin(a) * 1.15,
        );
      });
    });
  }, [positions]);

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = clock.elapsedTime * 0.035;
    }
    nodeRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const active = hovered === i;
      const target = active ? 1.3 : 1;
      const s = THREE.MathUtils.lerp(mesh.scale.x, target, 0.12);
      mesh.scale.setScalar(s);
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = THREE.MathUtils.lerp(
        mat.emissiveIntensity,
        active ? 0.5 : 0,
        0.12,
      );
    });
  });

  if (!near) return null;

  const setHover = (i: number | null) => {
    setHovered(i);
    uiStore.set({
      hoverKind: i === null ? null : 'node',
      hoverId: i === null ? null : SKILL_NODES[i].id,
    });
  };

  return (
    <group position={[0, 0.4, Z]}>
      <group ref={group}>
        <lineSegments geometry={baseEdges}>
          <lineBasicMaterial color="#a8a29e" transparent opacity={0.3} depthWrite={false} />
        </lineSegments>
        {activeEdges && (
          <lineSegments geometry={activeEdges}>
            <lineBasicMaterial color="#0f172a" transparent opacity={0.85} depthWrite={false} />
          </lineSegments>
        )}

        {positions.map((p, i) => (
          <mesh
            key={SKILL_NODES[i].id}
            ref={(el) => {
              nodeRefs.current[i] = el;
            }}
            position={p}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHover(i);
            }}
            onPointerOut={() => setHover(null)}
          >
            <icosahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial
              color={hovered === i ? '#0f172a' : '#7b766e'}
              roughness={0.42}
              metalness={0.55}
              emissive="#0f172a"
              emissiveIntensity={0}
            />
          </mesh>
        ))}

        {satellites.map((cluster, i) =>
          cluster.map((p, s) => (
            <mesh
              key={`${i}-${s}`}
              position={p}
              scale={hovered === i ? 1.5 : 1}
            >
              <octahedronGeometry args={[0.09, 0]} />
              <meshStandardMaterial
                color={hovered === i ? '#0f172a' : '#a8a29e'}
                roughness={0.5}
                metalness={0.4}
              />
            </mesh>
          )),
        )}

        {/* hub */}
        <mesh>
          <sphereGeometry args={[0.14, 16, 16]} />
          <meshStandardMaterial color="#1c1917" roughness={0.3} metalness={0.7} />
        </mesh>
      </group>
    </group>
  );
}
