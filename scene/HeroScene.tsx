'use client';

import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { IDENTITY_FRAG, IDENTITY_VERT } from '@/shaders/identity';
import { signals } from '@/lib/signals';
import { uiStore } from '@/lib/ui-store';
import { SECTIONS } from '@/lib/sections';

/* The Identity Core — the "self" as a machine. Displaced icosa shell
   driven by simplex noise, plus cursor-proximity ripples: the surface
   notices you. Collapses inward at boot so the camera can pass through. */

const HERO_Z = SECTIONS[1].z;

export default function HeroScene() {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const cage = useRef<THREE.LineSegments>(null);
  const ring = useRef<THREE.Mesh>(null);
  const hitTarget = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 99));

  const isMobile = useMemo(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 720px)').matches,
    [],
  );

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: IDENTITY_VERT,
        fragmentShader: IDENTITY_FRAG,
        uniforms: {
          uTime: { value: 0 },
          uAmp: { value: 0.34 },
          uCollapse: { value: 0 },
          uHit: { value: new THREE.Vector3(0, 0, 99) },
          uHitStrength: { value: 0 },
          uBase: { value: new THREE.Color('#b9b5ad') },
          uShade: { value: new THREE.Color('#4b463f') },
          uRim: { value: new THREE.Color('#f4f2ee') },
        },
      }),
    [],
  );

  const cageGeo = useMemo(
    () => new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.94, 1)),
    [],
  );

  const dust = useMemo(() => {
    const n = 160;
    const positions = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = 2.4 + Math.random() * 2.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame(({ clock, raycaster, camera }, dtRaw) => {
    const dt = Math.min(dtRaw, 1 / 20);
    const t = clock.elapsedTime;

    material.uniforms.uTime.value = t;
    material.uniforms.uCollapse.value = signals.collapse;

    // pointer ray → nearest point on the core's bounding sphere
    raycaster.setFromCamera(
      new THREE.Vector2(
        (signals.boot > 0.98 ? pointerNdcX() : 0),
        (signals.boot > 0.98 ? pointerNdcY() : 0),
      ),
      camera,
    );
    const sphere = new THREE.Sphere(new THREE.Vector3(0, 0, HERO_Z), 2.1);
    const hit = raycaster.ray.intersectSphere(sphere, hitTarget.current);

    const strengthTarget = hit && signals.boot > 0.98 ? 1 : 0;
    const u = material.uniforms.uHitStrength;
    u.value = THREE.MathUtils.lerp(u.value, strengthTarget, 1 - Math.exp(-4 * dt));
    if (hit) {
      const local = hitTarget.current.clone();
      if (group.current) group.current.worldToLocal(local);
      (material.uniforms.uHit.value as THREE.Vector3).lerp(local, 0.35);
    }

    const wasHover = uiStore.get().hoverKind === 'core';
    const isHover = strengthTarget === 1;
    if (wasHover !== isHover) uiStore.set({ hoverKind: isHover ? 'core' : null });

    if (group.current) {
      group.current.rotation.y = t * 0.08;
      group.current.rotation.x = Math.sin(t * 0.05) * 0.12;
    }
    if (cage.current) {
      cage.current.rotation.y = -t * 0.045;
      cage.current.rotation.z = t * 0.02;
    }
    if (ring.current) {
      ring.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.18) * 0.14;
      ring.current.rotation.z = t * 0.06;
    }
  });

  return (
    <group position={[0, 0.4, HERO_Z]}>
      <group ref={group}>
        <mesh ref={shell} material={material} frustumCulled={false}>
          <icosahedronGeometry args={[1.7, isMobile ? 12 : 24]} />
        </mesh>
        <lineSegments ref={cage} geometry={cageGeo}>
          <lineBasicMaterial
            color="#57534e"
            transparent
            opacity={0.16}
            depthWrite={false}
          />
        </lineSegments>
      </group>

      {/* machined ring — the core sits inside an instrument */}
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.9, 0.022, 8, 160]} />
        <meshStandardMaterial color="#57534e" roughness={0.35} metalness={0.8} />
      </mesh>
      <mesh rotation={[Math.PI / 2.1, 0.4, 0]}>
        <torusGeometry args={[3.5, 0.012, 8, 160]} />
        <meshStandardMaterial color="#a8a29e" roughness={0.4} metalness={0.7} />
      </mesh>

      <points geometry={dust} frustumCulled={false}>
        <pointsMaterial
          color="#57534e"
          size={0.035}
          sizeAttenuation
          transparent
          opacity={0.4}
          depthWrite={false}
        />
      </points>
    </group>
  );
}

/* module-scope pointer NDC readers — kept out of React entirely */
let _px = 0;
let _py = 0;
if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointermove',
    (e) => {
      _px = (e.clientX / window.innerWidth) * 2 - 1;
      _py = -((e.clientY / window.innerHeight) * 2 - 1);
    },
    { passive: true },
  );
}
function pointerNdcX() {
  return _px;
}
function pointerNdcY() {
  return _py;
}
