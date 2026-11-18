'use client';

import { useStore } from '@/lib/mini-store';
import { uiStore } from '@/lib/ui-store';
import { SECTIONS } from '@/lib/sections';
import { ambient } from '@/lib/audio';
import { scrollState } from '@/lib/signals';
import { useEffect, useRef, useState } from 'react';

/* The HUD frame: brand, menu, sound, and telemetry. No conventional
   navbar — a measured instrument frame around the viewport. */

function ProgressFill() {
  const fill = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      if (fill.current)
        fill.current.style.transform = `scaleX(${scrollState.progress})`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="progress-track" aria-hidden="true">
      <div className="progress-fill" ref={fill} />
    </div>
  );
}

export default function NavFrame() {
  const { menuOpen, soundOn, activeSection, booted } = useStore(uiStore);
  const [fps, setFps] = useState(60);

  useEffect(() => {
    const id = window.setInterval(() => {
      // signals has no fps field — derive from the store's low-perf flag
      setFps(uiStore.get().lowPerf ? 30 : 60);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const section = SECTIONS[activeSection];

  return (
    <>
      <div className="hud" aria-hidden={false}>
        <div className="hud__border" />
        <span className="hud__corner hud__corner--tl" />
        <span className="hud__corner hud__corner--tr" />
        <span className="hud__corner hud__corner--bl" />
        <span className="hud__corner hud__corner--br" />

        <div className="hud__row hud__row--top">
          <a
            className="brand"
            href="https://nyx.runs-on.dev"
            data-cursor="open"
            aria-label="C0NSEN7.XYZ home"
          >
            C0NSEN7.XYZ
          </a>
          <button
            type="button"
            className="hud-btn"
            onClick={() => uiStore.set({ menuOpen: !menuOpen })}
            aria-expanded={menuOpen}
            aria-controls="system-menu"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        <div className="hud__row hud__row--bottom">
          <div className="hud-meta hud-meta--bl">
            <button
              type="button"
              className="hud-btn"
              onClick={async () => {
                if (soundOn) {
                  ambient.disable();
                  uiStore.set({ soundOn: false });
                } else {
                  const ok = await ambient.enable();
                  uiStore.set({ soundOn: ok });
                }
              }}
              aria-pressed={soundOn}
            >
              Sound {soundOn ? 'On' : 'Off'}
            </button>
            <span className="mono" aria-hidden="true">
              {String(fps).padStart(2, '0')} FPS
            </span>
          </div>

          <div className="hud-meta hud-meta--right" aria-live="polite">
            <span className="mono-num">
              {String(activeSection + 1).padStart(2, '0')} /{' '}
              {String(SECTIONS.length).padStart(2, '0')}
            </span>
            <span className="mono">{booted ? section.name : 'Standby'}</span>
          </div>
        </div>
      </div>
      <ProgressFill />
    </>
  );
}
