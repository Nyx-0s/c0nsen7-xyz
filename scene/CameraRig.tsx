'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { camKeyAt, SECTION_COUNT } from '@/lib/sections';
import { pointerState, scrollState, signals } from '@/lib/signals';

/* The camera rig. Scroll position is mapped to a keyframe path through
   the world; mouse parallax is layered on top with velocity-dependent
   damping, so fast input is chased slowly — the system lags behind you
   as if processing. */

const smoothstep = (t: number) => t * t * (3 - 2 * t);

export default function CameraRig() {
  const pos = useRef(new THREE.Vector3(0, 0.2, 3.6));
  const look = useRef(new THREE.Vector3(0, 0, -3));
  const targetPos = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());
  const fov = useRef(44);

  useFrame(({ camera, clock }, dtRaw) => {
    const dt = Math.min(dtRaw, 1 / 20);

    // --- keyframe path ---------------------------------------------------
    const f = scrollState.progress * (SECTION_COUNT - 1);
    const i = Math.min(SECTION_COUNT - 2, Math.max(0, Math.floor(f)));
    const t = smoothstep(Math.min(1, Math.max(0, f - i)));

    const a = camKeyAt(i);
    const b = camKeyAt(i + 1);

    targetPos.current.set(
      THREE.MathUtils.lerp(a.pos[0], b.pos[0], t),
      THREE.MathUtils.lerp(a.pos[1], b.pos[1], t),
      THREE.MathUtils.lerp(a.pos[2], b.pos[2], t),
    );
    targetLook.current.set(
      THREE.MathUtils.lerp(a.look[0], b.look[0], t),
      THREE.MathUtils.lerp(a.look[1], b.look[1], t),
      THREE.MathUtils.lerp(a.look[2], b.look[2], t),
    );

    const keyFov = THREE.MathUtils.lerp(a.fov, b.fov, t);

    // --- micro drift: the drone never fully stops ------------------------
    const time = clock.elapsedTime;
    const driftX = Math.sin(time * 0.11 + f * 1.7) * 0.35;
    const driftY = Math.cos(time * 0.09 + f * 2.1) * 0.2;

    // --- pointer parallax with velocity-scaled lag -----------------------
    const speed = pointerState.speed;
    const lag = 1 - Math.min(0.9, speed / 3200); // flicks make it slower
    const parallax = 1.5 * lag;

    pointerState.sx = THREE.MathUtils.lerp(
      pointerState.sx,
      pointerState.x,
      1 - Math.exp(-4.5 * dt),
    );
    pointerState.sy = THREE.MathUtils.lerp(
      pointerState.sy,
      pointerState.y,
      1 - Math.exp(-4.5 * dt),
    );

    targetPos.current.x += pointerState.sx * parallax + driftX;
    targetPos.current.y += pointerState.sy * parallax * 0.6 + driftY;

    // --- drivable world: opt-in offsets from the capabilities controls ----
    targetPos.current.x += signals.driveX * 2.4;
    targetPos.current.y += signals.driveY * 1.4;
    targetLook.current.x += signals.driveX * 1.2;

    // --- boot framing: inside the core, then released --------------------
    const boot = smoothstep(Math.min(1, Math.max(0, signals.boot)));
    targetPos.current.lerp(
      new THREE.Vector3(0, 0.15, -38 + 3.4),
      1 - boot,
    );
    targetLook.current.lerp(new THREE.Vector3(0, 0, -43), 1 - boot);

    // --- damped follow (frame-rate independent) --------------------------
    const k = 3.4;
    const alpha = 1 - Math.exp(-k * dt);
    pos.current.lerp(targetPos.current, alpha);
    look.current.lerp(targetLook.current, alpha);

    camera.position.copy(pos.current);
    camera.lookAt(look.current);

    // cinematic bank: a degree of roll from pointer lean and scroll velocity
    const roll = THREE.MathUtils.clamp(
      -pointerState.sx * 0.022 - scrollState.velocity * 0.00035,
      -0.045,
      0.045,
    );
    camera.rotateZ(roll);

    const cam = camera as THREE.PerspectiveCamera;
    // velocity opens the lens a touch mid-scroll, then settles
    const kick = Math.min(2.2, Math.abs(scrollState.velocity) * 0.006);
    const targetFov = keyFov + kick;
    if (Math.abs(cam.fov - targetFov) > 0.01) {
      fov.current = THREE.MathUtils.lerp(fov.current, targetFov, alpha);
      cam.fov = fov.current;
      cam.updateProjectionMatrix();
    }
  });

  return null;
}
