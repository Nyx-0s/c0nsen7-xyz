'use client';

import { useEffect, useRef, useState } from 'react';
import { useStore } from '@/lib/mini-store';
import { uiStore } from '@/lib/ui-store';
import { PROJECTS } from '@/data/projects';

/* Locked dossier: once an artifact is clicked, its record stays open
   bottom-left while the environment holds the cooler focus. Esc or
   CLOSE releases it. */

export default function Dossier() {
  const { lockedProject } = useStore(uiStore);
  const panel = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(false);
  const project = PROJECTS.find((p) => p.id === lockedProject) ?? null;

  useEffect(() => {
    if (!project) setRoom(false);
  }, [project]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const locked = uiStore.get().lockedProject;
      if (!locked) return;
      if (panel.current?.contains(e.target as Node)) return;
      // clicking empty space releases the lock — but not a click on
      // another monument (it re-locks via its own handler)
      uiStore.set({ lockedProject: null, hoverKind: null, hoverId: null });
    };
    window.addEventListener('pointerdown', onDown);
    return () => window.removeEventListener('pointerdown', onDown);
  }, []);

  return (
    <div
      className={`dossier${project ? ' is-open' : ''}${room ? ' is-room' : ''}`}
      ref={panel}
      role="dialog"
      aria-label="Project dossier"
      aria-hidden={!project}
    >
      {project && (
        <>
          <button
            type="button"
            className="dossier__close"
            onClick={() =>
              uiStore.set({ lockedProject: null, hoverKind: null, hoverId: null })
            }
          >
            Close ✕
          </button>
          <span className="mono" style={{ color: 'var(--graphite)' }}>
            Artifact {project.codename} — {project.status}
          </span>
          <h3 className="heading" style={{ fontSize: '1.5rem' }}>
            {project.name}
          </h3>
          <p className="hovercard__desc">{project.description}</p>
          <div className="rule" />
          <div className="hovercard__tags">
            {project.tags.map((t) => (
              <span className="hovercard__tag" key={t}>
                {t}
              </span>
            ))}
          </div>
          <span className="mono" style={{ color: 'var(--steel)' }}>
            Domain — {project.domain}
          </span>
          <button
            type="button"
            className="hud-btn"
            onClick={() => setRoom((v) => !v)}
            aria-pressed={room}
          >
            {room ? 'Exit showroom' : 'Enter showroom'}
          </button>
        </>
      )}
    </div>
  );
}
