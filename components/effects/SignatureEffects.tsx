'use client';

import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { uiStore } from '@/lib/ui-store';
import { scrollState } from '@/lib/signals';
import { SECTION_COUNT } from '@/lib/sections';
import { scrollToSection } from '@/lib/scroll';

/* Signature DOM effects layered over the WebGL world. The 3D scenes
   already carry the camera journey, the identity core and the
   pull-back; this layer adds the tactile, pointer-driven moments:
   flashlight, x-ray scan, photo trail, pond ripples, glass shatter
   on section change, the photo tunnel between chapters and the
   sunset tint that deepens with progress. All of it is decorative
   (aria-hidden) and reduced-motion aware. */

const TUNNEL_FRAMES = Array.from({ length: 8 }, (_, i) => ({
  z: 160 + i * 110,
  r: (i % 2 ? -1 : 1) * i * 2.2,
  d: -(i * 1.6),
}));

export default function SignatureEffects() {
  const flash = useRef<HTMLDivElement>(null);
  const xray = useRef<HTMLDivElement>(null);
  const trail = useRef<HTMLDivElement>(null);
  const ripples = useRef<HTMLDivElement>(null);
  const shatter = useRef<HTMLDivElement>(null);
  const tunnel = useRef<HTMLDivElement>(null);
  const sunset = useRef<HTMLDivElement>(null);
  const cineTop = useRef<HTMLDivElement>(null);
  const cineBottom = useRef<HTMLDivElement>(null);
  const sweep = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;

    let flashOn = false;
    let lastTrail = 0;
    let lastShatter = 0;
    let lastSection = uiStore.get().activeSection;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      flash.current?.style.setProperty('--mx', `${e.clientX}px`);
      flash.current?.style.setProperty('--my', `${e.clientY}px`);
      xray.current?.style.setProperty('--mx', `${e.clientX}px`);
      xray.current?.style.setProperty('--my', `${e.clientY}px`);

      if (!fine || reduced || !trail.current) return;
      const now = performance.now();
      if (now - lastTrail < 48) return;
      lastTrail = now;
      const dot = document.createElement('i');
      dot.style.left = `${e.clientX - 2}px`;
      dot.style.top = `${e.clientY - 2}px`;
      trail.current.appendChild(dot);
      if (trail.current.children.length > 24) {
        trail.current.firstElementChild?.remove();
      }
      window.setTimeout(() => dot.remove(), 820);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'f') {
        flashOn = !flashOn;
        document.body.classList.toggle('flash-on', flashOn);
      }
      if (k === 'g' && !reduced) {
        const el = document.querySelectorAll<HTMLElement>('.overlay')[
          uiStore.get().activeSection
        ];
        if (el) {
          el.classList.remove('gravity');
          void el.offsetWidth;
          el.classList.add('gravity');
          window.setTimeout(() => el.classList.remove('gravity'), 1500);
        }
      }
      if ((k === '[' || k === ']') && uiStore.get().booted) {
        const total = SECTION_COUNT;
        const next = Math.max(
          0,
          Math.min(
            total - 1,
            uiStore.get().activeSection + (k === ']' ? 1 : -1),
          ),
        );
        scrollToSection(next, total);
      }
    };

    const onDown = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;

      const jelly = target?.closest<HTMLElement>(
        '.hud-btn, .contact-link, .menu__item',
      );
      if (jelly) {
        jelly.classList.remove('is-jelly');
        void jelly.offsetWidth;
        jelly.classList.add('is-jelly');
      }

      if (!ripples.current) return;
      if (uiStore.get().activeSection < 8) return;
      if (target?.closest('a,button,.menu,.dossier')) return;
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      ripples.current.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 1300);
    };

    const triggerShatter = () => {
      const host = shatter.current;
      if (reduced || !host) return;
      const now = performance.now();
      if (now - lastShatter < 1300) return;
      lastShatter = now;

      host.innerHTML = '';
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 4; col++) {
          const shard = document.createElement('i');
          shard.style.left = `${(col * 100) / 4}%`;
          shard.style.top = `${(row * 100) / 3}%`;
          shard.style.width = `${100 / 4}%`;
          shard.style.height = `${100 / 3}%`;
          const j = (base: number) =>
            (base + Math.random() * 16 - 8).toFixed(1);
          shard.style.clipPath = `polygon(${j(15)}% ${j(12)}%, ${j(88)}% ${j(8)}%, ${j(92)}% ${j(90)}%, ${j(10)}% ${j(88)}%)`;
          shard.style.setProperty(
            '--dx',
            `${(Math.random() * 2 - 1) * 220}px`,
          );
          shard.style.setProperty(
            '--dy',
            `${(Math.random() * 2 - 1) * 180}px`,
          );
          shard.style.setProperty('--rot', `${(Math.random() * 2 - 1) * 28}deg`);
          shard.style.animationDelay = `${(Math.random() * 0.08).toFixed(2)}s`;
          host.appendChild(shard);
        }
      }
      host.classList.remove('is-live');
      void host.offsetWidth;
      host.classList.add('is-live');

      if (sweep.current) {
        sweep.current.classList.remove('is-live');
        void sweep.current.offsetWidth;
        sweep.current.classList.add('is-live');
      }

      window.setTimeout(() => {
        host.classList.remove('is-live');
        host.innerHTML = '';
      }, 1150);
    };

    const unsub = uiStore.subscribe(() => {
      const section = uiStore.get().activeSection;
      if (section !== lastSection) {
        lastSection = section;
        triggerShatter();
      }
    });

    const loop = () => {
      const p = scrollState.progress;
      const f = p * (SECTION_COUNT - 1);
      const mid = Math.abs(f - Math.round(f));
      const tunnelOpacity = Math.max(0, 1 - Math.abs(mid - 0.5) / 0.26);
      if (tunnel.current) {
        tunnel.current.style.opacity = (tunnelOpacity * 0.75).toFixed(3);
      }
      if (sunset.current) {
        sunset.current.style.opacity = (p * 0.22).toFixed(3);
      }
      const cine = Math.max(0, 1 - Math.abs(mid - 0.5) / 0.22) * 0.4;
      if (cineTop.current) {
        cineTop.current.style.transform = `scaleY(${cine.toFixed(3)})`;
      }
      if (cineBottom.current) {
        cineBottom.current.style.transform = `scaleY(${cine.toFixed(3)})`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);

    return () => {
      cancelAnimationFrame(raf);
      unsub();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return (
    <>
      <div className="sunset" ref={sunset} aria-hidden="true" />
      <div className="letterbox letterbox--top" ref={cineTop} aria-hidden="true" />
      <div className="letterbox letterbox--bottom" ref={cineBottom} aria-hidden="true" />
      <div className="sweep" ref={sweep} aria-hidden="true" />

      <div className="tunnel" ref={tunnel} aria-hidden="true">
        <div className="tunnel__inner">
          {TUNNEL_FRAMES.map((fr, i) => (
            <span
              key={i}
              className="tunnel__frame"
              style={
                {
                  '--z': `${-fr.z}px`,
                  '--z2': `${-(fr.z + 900)}px`,
                  '--r': `${fr.r}`,
                  '--d': `${fr.d}s`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      </div>

      <div className="flashlight" ref={flash} aria-hidden="true" />
      <div className="xray" ref={xray} aria-hidden="true" />
      <div className="shatter" ref={shatter} aria-hidden="true" />
      <div className="ripples" ref={ripples} aria-hidden="true" />
      <div className="trail" ref={trail} aria-hidden="true" />
    </>
  );
}
