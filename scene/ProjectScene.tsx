'use client';

import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ContactShadows } from '@react-three/drei';
import { PROJECTS, type Project } from '@/data/projects';
import { useSectionNear } from './section-visibility';
import { SECTIONS } from '@/lib/sections';
import { uiStore } from '@/lib/ui-store';
import { signals } from '@/lib/signals';

/* The Artifact Universe — projects as monuments arranged on an arc
   the camera faces. Hovering a monument turns it toward you, dims the
   rest and shifts the environment half a step cooler. Clicking locks
   its dossier open. */

const Z = SECTIONS[4].z;
const RADIUS = 10.5;

function layout(i: number): { pos: THREE.Vector3; rotY: number } {
  const n = PROJECTS.length;
  const a = ((i / (n - 1)) - 0.5) * Math.PI * 0.92;
  return {
    pos: new THREE.Vector3(Math.sin(a) * RADIUS, Math.sin(i * 1.9) * 0.7, -Math.cos(a) * RADIUS + RADIUS * 0.62),
    rotY: -a,
  };
}

/* Monument forms — abstract machines, not literal icons. */
function Monument({ form, dim }: { form: Project['form']; dim: boolean }) {
  const mat = (
    <meshStandardMaterial
      color={dim ? '#c4c0b8' : '#b0aba2'}
      roughness={0.55}
      metalness={0.3}
      envMapIntensity={dim ? 0.7 : 1}
    />
  );

  switch (form) {
    case 'slab-stack':
      return (
        <group>
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[0, i * 0.85 - 0.8, 0]} rotation={[0, i * 0.28, 0]}>
              <boxGeometry args={[1.7 - i * 0.32, 0.5, 1.7 - i * 0.32]} />
              {mat}
            </mesh>
          ))}
          <mesh position={[0, 2.2, 0]}>
            <octahedronGeometry args={[0.34, 0]} />
            {mat}
          </mesh>
        </group>
      );
    case 'prism':
      return (
        <group>
          <mesh rotation={[0, Math.PI / 6, 0]}>
            <cylinderGeometry args={[1.05, 1.05, 2.6, 6]} />
            {mat}
          </mesh>
          <mesh position={[0, 1.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.85, 0.05, 8, 6]} />
            {mat}
          </mesh>
        </group>
      );
    case 'knot':
      return (
        <group>
          <mesh rotation={[Math.PI / 2.6, 0, 0]}>
            <torusKnotGeometry args={[0.95, 0.26, 120, 14, 2, 3]} />
            {mat}
          </mesh>
          <mesh position={[0, -1.4, 0]}>
            <cylinderGeometry args={[0.5, 0.6, 0.18, 24]} />
            {mat}
          </mesh>
        </group>
      );
    case 'pylon':
      return (
        <group>
          <mesh position={[-0.9, 0.4, 0]}>
            <boxGeometry args={[0.34, 3.2, 0.34]} />
            {mat}
          </mesh>
          <mesh position={[0.9, 0.4, 0]}>
            <boxGeometry args={[0.34, 3.2, 0.34]} />
            {mat}
          </mesh>
          <mesh position={[0, 1.3, 0]} rotation={[0, 0, 0.02]}>
            <boxGeometry args={[3.1, 0.16, 0.9]} />
            {mat}
          </mesh>
          <mesh position={[0, 0.3, 0]}>
            <boxGeometry args={[2.6, 0.08, 0.5]} />
            {mat}
          </mesh>
        </group>
      );
    case 'lattice':
      return (
        <group>
          {[-0.7, 0, 0.7].map((x) =>
            [-0.7, 0, 0.7].map((z) => (
              <mesh key={`${x}-${z}`} position={[x, Math.abs(x * z) * 1.6 - 0.5, z]}>
                <boxGeometry args={[0.26, 1.6 + (x === 0 ? 0.9 : 0), 0.26]} />
                {mat}
              </mesh>
            )),
          )}
          <mesh position={[0, 1.6, 0]}>
            <sphereGeometry args={[0.32, 18, 18]} />
            {mat}
          </mesh>
        </group>
      );
    case 'orbit':
      return (
        <group>
          <mesh>
            <icosahedronGeometry args={[0.72, 0]} />
            {mat}
          </mesh>
          {[0, 1, 2].map((i) => (
            <mesh key={i} rotation={[i * 0.9, i * 0.6, i * 0.35]}>
              <torusGeometry args={[1.35 + i * 0.3, 0.022, 8, 80]} />
              {mat}
            </mesh>
          ))}
        </group>
      );
    case 'cores':
    default:
      return (
        <group>
          {[0, 1, 2].map((i) => (
            <mesh key={i} rotation={[i * 0.5, i * 0.8, 0]}>
              <torusGeometry args={[1.25 - i * 0.34, 0.05, 8, 64]} />
              {mat}
            </mesh>
          ))}
          <mesh>
            <sphereGeometry args={[0.3, 18, 18]} />
            {mat}
          </mesh>
        </group>
      );
  }
}

function MonumentGroup({
  project,
  index,
  hovered,
  locked,
  onHover,
}: {
  project: Project;
  index: number;
  hovered: boolean;
  locked: boolean;
  onHover: (id: string | null) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const { pos, rotY } = useMemo(() => layout(index), [index]);
  const active = hovered || locked;

  useFrame(({ clock }, dtRaw) => {
    if (!group.current) return;
    const dt = Math.min(dtRaw, 1 / 20);
    const t = clock.elapsedTime;
    // idle drift → turn to face you when active
    const targetY = active ? rotY * 0.15 : rotY + Math.sin(t * 0.2 + index) * 0.06;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      targetY,
      1 - Math.exp(-3.5 * dt),
    );
    const s = active ? 1.07 : 1;
    const scale = THREE.MathUtils.lerp(group.current.scale.x, s, 1 - Math.exp(-4 * dt));
    group.current.scale.setScalar(scale);
    group.current.position.y = pos.y + Math.sin(t * 0.4 + index * 1.3) * 0.1;
  });

  return (
    <group
      ref={group}
      position={pos}
      rotation={[0, rotY, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(project.id);
      }}
      onPointerOut={() => onHover(null)}
      onClick={(e) => {
        e.stopPropagation();
        const locked = uiStore.get().lockedProject;
        uiStore.set({
          lockedProject: locked === project.id ? null : project.id,
          hoverKind: 'project',
          hoverId: project.id,
        });
      }}
    >
      {/* plinth */}
      <mesh position={[0, -2.05, 0]}>
        <cylinderGeometry args={[1.5, 1.7, 0.22, 40]} />
        <meshStandardMaterial color="#a8a29e" roughness={0.85} metalness={0.05} />
      </mesh>
      <Monument form={project.form} dim={!active} />
      {/* codename pin */}
      <mesh position={[0, 2.9, 0]}>
        <octahedronGeometry args={[0.07, 0]} />
        <meshStandardMaterial
          color={active ? '#0f172a' : '#78716c'}
          roughness={0.4}
          metalness={0.6}
          emissive="#0f172a"
          emissiveIntensity={active ? 0.6 : 0}
        />
      </mesh>
    </group>
  );
}

export default function ProjectScene() {
  const near = useSectionNear(4);
  const [hovered, setHovered] = useState<string | null>(null);

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 1 / 20);
    const locked = uiStore.get().lockedProject;
    const target = hovered || locked ? 1 : 0;
    signals.focus = THREE.MathUtils.lerp(
      signals.focus,
      target,
      1 - Math.exp(-3 * dt),
    );
  });

  if (!near) return null;

  const setHover = (id: string | null) => {
    setHovered(id);
    const locked = uiStore.get().lockedProject;
    if (!locked) {
      uiStore.set({ hoverKind: id ? 'project' : null, hoverId: id });
    }
  };

  return (
    <group position={[0, 0.6, Z]}>
      {PROJECTS.map((p, i) => (
        <MonumentGroup
          key={p.id}
          project={p}
          index={i}
          hovered={hovered === p.id}
          locked={uiStore.get().lockedProject === p.id}
          onHover={setHover}
        />
      ))}

      <ContactShadows
        position={[0, -2.3, 1.5]}
        scale={30}
        blur={2.8}
        opacity={0.3}
        far={10}
        resolution={256}
        color="#3f3a34"
      />
    </group>
  );
}
