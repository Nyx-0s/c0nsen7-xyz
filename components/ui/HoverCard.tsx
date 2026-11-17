'use client';

import { useEffect, useRef } from 'react';
import { useStore } from '@/lib/mini-store';
import { uiStore } from '@/lib/ui-store';
import { pointerState } from '@/lib/signals';
import { SKILL_NODES } from '@/data/skills';
import { PROJECTS } from '@/data/projects';

/* The inspection card. Follows the cursor with slight lag, shows
   what a hovered node or artifact is made of. Driven by DOM writes —
   no React state per frame. */

export default function HoverCard() {
  const card = useRef<HTMLDivElement>(null);
  const { hoverKind, hoverId, lockedProject } = useStore(uiStore);
  const lastPos = useRef({ x: 0, y: 0, init: false });

  const node = hoverKind === 'node' ? SKILL_NODES.find((n) => n.id === hoverId) : null;
  const project =
    hoverKind === 'project' && !lockedProject
      ? PROJECTS.find((p) => p.id === hoverId)
      : null;
  const thread = hoverKind === 'research' ? hoverId : null;
  const show = Boolean(node || project || thread);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const el = card.current;
      if (el) {
        if (!lastPos.current.init) {
          lastPos.current = { x: pointerState.px, y: pointerState.py, init: true };
        }
        // instrument lag: the card trails the pointer
        lastPos.current.x += (pointerState.px - lastPos.current.x) * 0.14;
        lastPos.current.y += (pointerState.py - lastPos.current.y) * 0.14;

        const w = el.offsetWidth || 300;
        const h = el.offsetHeight || 140;
        const x = Math.min(window.innerWidth - w - 24, lastPos.current.x + 28);
        const y = Math.min(window.innerHeight - h - 24, lastPos.current.y + 24);
        el.style.transform = `translate(${Math.max(24, x)}px, ${Math.max(24, y)}px)`;
        el.style.opacity = show ? '1' : '0';
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [show]);

  return (
    <div className="hovercard" ref={card} aria-hidden="true">
      {node && (
        <>
          <span className="mono" style={{ color: 'var(--graphite)' }}>
            Node — {node.tag}
          </span>
          <span className="hovercard__title">{node.name}</span>
          <div className="hovercard__tags">
            {node.details.map((d) => (
              <span className="hovercard__tag" key={d}>
                {d}
              </span>
            ))}
          </div>
        </>
      )}

      {project && (
        <>
          <span className="mono" style={{ color: 'var(--graphite)' }}>
            Artifact {project.codename} — {project.domain}
          </span>
          <span className="hovercard__title">{project.name}</span>
          <p className="hovercard__desc">{project.description}</p>
          <div className="hovercard__tags">
            {project.tags.map((t) => (
              <span className="hovercard__tag" key={t}>
                {t}
              </span>
            ))}
          </div>
          <span className="mono" style={{ color: 'var(--steel)' }}>
            Click to lock dossier
          </span>
        </>
      )}

      {thread && (
        <>
          <span className="mono" style={{ color: 'var(--graphite)' }}>
            Research thread
          </span>
          <span className="hovercard__title">
            {
              [
                '',
                'Vulnerability mechanics',
                'Behavioral signal analysis',
                'Consent as a primitive',
                'Agentic failure modes',
                'Detection methodology',
                'System recovery patterns',
              ][Number(thread.replace('t', ''))] ?? 'Thread'
            }
          </span>
        </>
      )}
    </div>
  );
}
