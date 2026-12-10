'use client';

import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { scrollState, signals } from '@/lib/signals';
import { SECTION_COUNT } from '@/lib/sections';
import { uiStore } from '@/lib/ui-store';
import { EXPERIENCE } from '@/data/experience';
import { CREDENTIALS } from '@/data/credentials';
import { CONTACT } from '@/data/contact';

/* Spatial typography. Every word of this site lives here, in the DOM,
   layered over the world. Visibility is driven directly from scroll
   progress in one rAF loop — React never re-renders per frame.

   The same loop also drives the DOM-side signatures: the hero letter
   portal + magnetic text, the About blueprint reveal and paper stack,
   the isometric capabilities flyover, the artifact cube, the
   scroll-driven research comic, the experience road and the contact
   pour. */

interface Capability {
  name: string;
  tag: string;
  desc: string;
}

const NODES: Capability[] = [
  { name: 'Offensive Security', tag: 'Adversarial', desc: 'Web, network and endpoint testing across OWASP Top 10 classes, auth bypass and exploit validation, with reproducible VAPT reporting.' },
  { name: 'Detection Engineering', tag: 'Signal', desc: 'Turning behaviour into detections: log normalisation, correlation, severity scoring and triage workflows that survive tuning.' },
  { name: 'Automation', tag: 'Leverage', desc: 'Python tooling and pipelines that remove manual toil from monitoring, reporting and operational data work.' },
  { name: 'Infrastructure', tag: 'Foundation', desc: 'Deployments, configuration hardening and stability across business systems and network interfaces.' },
  { name: 'Research', tag: 'Discovery', desc: 'Threads on vulnerability mechanics, consent, agentic failure modes and recovery patterns.' },
  { name: 'Cloud & Network', tag: 'Topology', desc: 'Service and network configuration review, monitoring and remediation across deployment environments.' },
  { name: 'Forensics', tag: 'Evidence', desc: 'Incident reconstruction: what happened, in what order, and what the evidence actually supports.' },
  { name: 'Systems Architecture', tag: 'Structure', desc: 'Designing components and interfaces so systems fail in understandable, recoverable ways.' },
];

const NODE_COORDS: [number, number][] = [
  [14, 16], [50, 14], [86, 16],
  [14, 50], [86, 50],
  [14, 84], [50, 86], [86, 84],
];

const RESEARCH = [
  { t: 'Vulnerability mechanics', d: 'How classes of flaws propagate through a system, and where a fix actually holds.', no: 'R-01' },
  { t: 'Behavioural signal analysis', d: 'Separating real behaviour from noise when the data is thin and the stakes are high.', no: 'R-02' },
  { t: 'Consent as a primitive', d: 'Designing systems where permission is state, not paperwork.', no: 'R-03' },
  { t: 'Agentic failure modes', d: 'Where autonomous agents break quietly, and the guardrails that catch it.', no: 'R-04' },
  { t: 'Detection methodology', d: 'Detections with explicit assumptions, review loops and an expiry date.', no: 'R-05' },
  { t: 'System recovery patterns', d: 'Detection, containment, rebuild, verification: recovery as a repeatable shape.', no: 'R-06' },
];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export default function SectionOverlays() {
  const root = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLHeadingElement>(null);
  const readoutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    if (!host) return;

    const overlays = Array.from(host.querySelectorAll<HTMLElement>('.overlay'));
    const heroLock = host.querySelector<HTMLElement>('.hero-lockup');
    const hint = host.querySelector<HTMLElement>('.scroll-hint');
    const timelineItems = Array.from(
      host.querySelectorAll<HTMLElement>('.timeline__item'),
    );

    /* -- hero letters (portal + follow text) -- */
    const hero = heroRef.current;
    if (hero && hero.dataset.split !== '1') {
      const text = hero.textContent ?? '';
      hero.textContent = '';
      for (const ch of text) {
        const span = document.createElement('span');
        span.className = ch === ' ' ? 'letter letter--space' : 'letter';
        span.textContent = ch === ' ' ? '\u00A0' : ch;
        hero.appendChild(span);
      }
      hero.dataset.split = '1';
    }
    const heroLetters = hero
      ? Array.from(hero.querySelectorAll<HTMLElement>('.letter'))
      : [];
    let heroRects = heroLetters.map((el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    });
    let lastSt = -1;

    /* -- blueprint -- */
    const bpPaths = Array.from(
      host.querySelectorAll<SVGPathElement>('.bp-line'),
    );
    const bpLens = bpPaths.map((p) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
      return len;
    });
    let lastBp = -1;

    /* -- page road -- */
    const road = host.querySelector<SVGPathElement>('.road__path');
    const roadDot = host.querySelector<SVGCircleElement>('.road__dot');
    const roadLen = road?.getTotalLength() ?? 0;
    if (road && roadLen) {
      road.style.strokeDasharray = `${roadLen}`;
      road.style.strokeDashoffset = `${roadLen}`;
    }
    let lastRoad = -1;

    /* -- research comic -- */
    const comic = host.querySelector<HTMLElement>('.comic');
    let comicShift = Math.max(
      0,
      (comic?.scrollWidth ?? 0) - window.innerWidth + 140,
    );
    let lastComic = -1;

    /* -- contact pour -- */
    const pour = host.querySelector<HTMLElement>('.pour');
    let lastPour = -1;

    /* -- isometric flyover -- */
    const iso = host.querySelector<HTMLElement>('.iso');
    let lastIso = -1;

    /* -- node inspection -- */
    const plane = host.querySelector<HTMLElement>('.iso__plane');
    const nodes = Array.from(host.querySelectorAll<HTMLElement>('.iso__node'));

    const inspect = (index: number) => {
      const node = NODES[index];
      nodes.forEach((el, i) => el.classList.toggle('is-active', i === index));
      if (readoutRef.current) {
        readoutRef.current.innerHTML =
          `<p class="mono">Node 0${index + 1} · ${node.tag}</p>` +
          `<h3>${node.name}</h3><p>${node.desc}</p>`;
      }
    };

    const onNode = (e: Event) => {
      const target = e.target instanceof Element ? e.target : null;
      const btn = target?.closest<HTMLElement>('.iso__node');
      if (!btn) return;
      inspect(Number(btn.dataset.node));
    };
    plane?.addEventListener('pointerover', onNode);
    plane?.addEventListener('click', onNode);
    plane?.addEventListener('focusin', onNode);

    /* -- drive mode -- */
    const driveBtn = host.querySelector<HTMLButtonElement>('.drive-btn');
    let driving = false;
    const onDrive = () => {
      driving = !driving;
      driveBtn?.setAttribute('aria-pressed', String(driving));
      if (driveBtn) {
        driveBtn.textContent = `Drive mode · ${driving ? 'On' : 'Off'}`;
      }
      if (!driving) {
        signals.driveX = 0;
        signals.driveY = 0;
      }
    };
    driveBtn?.addEventListener('click', onDrive);

    const onDriveKey = (e: KeyboardEvent) => {
      if (!driving || !e.key.startsWith('Arrow')) return;
      e.preventDefault();
      if (e.key === 'ArrowLeft') signals.driveX = clamp(signals.driveX - 0.18, -1, 1);
      if (e.key === 'ArrowRight') signals.driveX = clamp(signals.driveX + 0.18, -1, 1);
      if (e.key === 'ArrowUp') signals.driveY = clamp(signals.driveY - 0.16, -1, 1);
      if (e.key === 'ArrowDown') signals.driveY = clamp(signals.driveY + 0.16, -1, 1);
    };
    window.addEventListener('keydown', onDriveKey);

    /* -- gallery layout toggle -- */
    const layoutBtn = host.querySelector<HTMLButtonElement>('.gallery-layout-btn');
    const onLayout = () => {
      const next = uiStore.get().galleryMode === 'arc' ? 'spiral' : 'arc';
      uiStore.set({ galleryMode: next });
      if (layoutBtn) {
        layoutBtn.textContent = `Layout · ${next === 'arc' ? 'Arc' : 'Spiral'}`;
      }
    };
    layoutBtn?.addEventListener('click', onLayout);

    /* -- pointer (magnetic hero text) -- */
    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const onPointer = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    /* -- magnetic contact links -- */
    const magnets = Array.from(
      host.querySelectorAll<HTMLElement>('.contact-link'),
    );
    let magnetRects: { x: number; y: number }[] | null = null;

    const onResize = () => {
      magnetRects = null;
      heroRects = heroLetters.map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      });
      comicShift = Math.max(
        0,
        (comic?.scrollWidth ?? 0) - window.innerWidth + 140,
      );
    };
    window.addEventListener('resize', onResize);

    let raf = 0;
    const loop = () => {
      const f = scrollState.progress * (SECTION_COUNT - 1);

      overlays.forEach((el, i) => {
        const d = Math.abs(f - i);
        const opacity = Math.max(0, 1 - d * 1.55);
        const visible = opacity > 0.015;
        el.style.opacity = opacity.toFixed(3);
        el.style.visibility = visible ? 'visible' : 'hidden';
        // content drifts a half-step against the camera and stretches
        // very slightly with scroll velocity — the cinematic push
        const stretch =
          1 + Math.min(0.012, Math.abs(scrollState.velocity) * 0.00006);
        el.style.transform = `translateY(${(f - i) * -26}px) scale(${stretch.toFixed(4)})`;
      });

      if (heroLock) {
        const o = Math.max(0, 1 - Math.abs(f - 1) * 1.8);
        heroLock.style.transform = `translateY(${Math.max(0, f - 1) * -40}px) scale(${0.96 + o * 0.04})`;
      }

      if (hint) {
        hint.style.opacity = scrollState.progress < 0.015 ? '1' : '0';
      }

      /* hero: letters open into a portal and lean toward the pointer */
      const st = clamp(f - 1, 0, 1);
      if (Math.abs(st - lastSt) > 0.012) {
        lastSt = st;
        heroLetters.forEach((el, k) => {
          const r = heroRects[k];
          let mx = 0;
          let my = 0;
          if (r) {
            const dx = pointer.x - r.x;
            const dy = pointer.y - r.y;
            const dist = Math.hypot(dx, dy) || 1;
            const force = Math.max(0, 1 - dist / 340) * 12;
            mx = (dx / dist) * force;
            my = (dy / dist) * force;
          }
          el.style.transform =
            `translate(${mx.toFixed(1)}px, ${my.toFixed(1)}px) ` +
            `translateZ(${(st * 180).toFixed(0)}px) scale(${(1 + st * 1.6).toFixed(3)})`;
          el.style.opacity = String(clamp(1 - st * 1.15, 0, 1));
        });
      }

      /* about: draw the schematic */
      const bp = clamp((f - 1.55) / 0.75, 0, 1);
      if (Math.abs(bp - lastBp) > 0.012) {
        lastBp = bp;
        bpPaths.forEach((p, i) => {
          p.style.strokeDashoffset = `${bpLens[i] * (1 - bp)}`;
        });
      }

      /* capabilities: isometric flyover */
      const isoL = clamp(f - 3 + 0.5, 0, 1);
      if (Math.abs(isoL - lastIso) > 0.008 && iso) {
        lastIso = isoL;
        iso.style.transform =
          `rotateX(${(48 - isoL * 12).toFixed(1)}deg) ` +
          `rotateZ(${(-32 + isoL * 10).toFixed(1)}deg) ` +
          `translateY(${((0.5 - isoL) * 40).toFixed(1)}px)`;
      }

      /* research: scroll-driven comic */
      const cl = clamp(f - 5 + 0.5, 0, 1);
      if (Math.abs(cl - lastComic) > 0.008 && comic) {
        lastComic = cl;
        comic.style.transform = `translate3d(${-cl * comicShift}px, 0, 0)`;
      }

      /* experience: the road + active entry */
      const rl = clamp(f - 6 + 0.5, 0, 1);
      if (Math.abs(rl - lastRoad) > 0.008 && road && roadLen) {
        lastRoad = rl;
        road.style.strokeDashoffset = `${roadLen * (1 - rl)}`;
        const pt = road.getPointAtLength(roadLen * rl);
        roadDot?.setAttribute('cx', pt.x.toFixed(1));
        roadDot?.setAttribute('cy', pt.y.toFixed(1));
      }
      const expF = (f - 6) * (EXPERIENCE.length - 1) + (EXPERIENCE.length - 1) / 2;
      timelineItems.forEach((el, i) => {
        el.classList.toggle('is-active', Math.abs(expF - i) < 0.6);
      });

      /* contact: pour */
      const pl = clamp((f - 7.55) / 1.1, 0, 1);
      if (Math.abs(pl - lastPour) > 0.01 && pour) {
        lastPour = pl;
        pour.style.transform = `scaleY(${pl.toFixed(3)})`;
      }

      /* contact: magnetic links */
      const contactNear = Math.abs(f - 8) < 0.9;
      if (contactNear) {
        if (!magnetRects) {
          magnetRects = magnets.map((el) => {
            const r = el.getBoundingClientRect();
            return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
          });
        }
        magnets.forEach((el, i) => {
          const r = magnetRects?.[i];
          if (!r) return;
          const dx = pointer.x - r.x;
          const dy = pointer.y - r.y;
          const d = Math.hypot(dx, dy) || 1;
          const force = Math.max(0, 1 - d / 260) * 9;
          el.style.transform = `translate(${((dx / d) * force).toFixed(1)}px, ${((dy / d) * force).toFixed(1)}px)`;
        });
      } else if (magnetRects) {
        magnetRects = null;
        magnets.forEach((el) => {
          el.style.transform = '';
        });
      }

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      plane?.removeEventListener('pointerover', onNode);
      plane?.removeEventListener('click', onNode);
      plane?.removeEventListener('focusin', onNode);
      driveBtn?.removeEventListener('click', onDrive);
      layoutBtn?.removeEventListener('click', onLayout);
      window.removeEventListener('keydown', onDriveKey);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className="overlays" ref={root}>
      {/* 00 — THE VOID */}
      <section className="overlay overlay--center" aria-label="Introduction" style={{ zIndex: 1 }}>
        <div className="overlay__inner" style={{ alignItems: 'center' }}>
          <p className="heading" style={{ maxWidth: '22ch', textWrap: 'balance' }}>
            “Even if you&rsquo;re not ready for the day,
            <br />
            it cannot always be night.”
          </p>
          <p className="mono" style={{ color: 'var(--graphite)' }}>
            Attributed — Kanye West / Praise God
          </p>
        </div>
      </section>

      {/* 01 — THE IDENTITY CORE */}
      <section className="overlay overlay--hero" aria-label="Aryan Ahlawat — identity" id="section-hero" style={{ zIndex: 2 }}>
        <div className="overlay__inner overlay__inner--wide hero-lockup">
          <p className="mono" style={{ color: 'var(--graphite)' }}>
            Cybersecurity / Systems / Automation / Research
          </p>
          <h1 className="monument hero-monument" ref={heroRef}>
            Aryan Ahlawat
          </h1>
          <div className="hero-support">
            <p className="lede">
              I study systems by understanding how they behave, how they fail,
              and how they can be rebuilt.
            </p>
            <div className="scroll-hint mono" aria-hidden="true">
              <span className="scroll-hint__line" />
              Scroll to enter
            </div>
          </div>
        </div>
      </section>

      {/* 02 — THE ARCHITECT */}
      <section className="overlay overlay--right" aria-label="About" style={{ zIndex: 3 }}>
        <div className="overlay__inner">
          <p className="mono label">02 / The Architect</p>
          <h2 className="heading">About</h2>
          <p className="lede">
            Cybersecurity professional and systems-oriented builder working
            across security, automation, infrastructure, research and
            technology.
          </p>

          <div className="metric-list" role="list">
            {[
              ['01', 'Security', 'Adversarial'],
              ['02', 'Automation', 'Leverage'],
              ['03', 'Research', 'Discovery'],
              ['04', 'Systems', 'Foundation'],
            ].map(([idx, name, tag]) => (
              <div className="metric-row" role="listitem" key={name}>
                <span className="mono-num metric-row__idx">{idx}</span>
                <span className="metric-row__name">{name}</span>
                <span className="mono metric-row__tag">{tag}</span>
              </div>
            ))}
          </div>

          {/* paper cutout collage */}
          <div className="paper-stack" aria-label="Working modes">
            <article className="paper" style={{ '--i': 0 } as CSSProperties}>
              <h3 className="mono">Offensive</h3>
              <p>Find the break before someone else does.</p>
            </article>
            <article className="paper" style={{ '--i': 1 } as CSSProperties}>
              <h3 className="mono">Defensive</h3>
              <p>Detect, triage, and close what slipped through.</p>
            </article>
            <article className="paper" style={{ '--i': 2 } as CSSProperties}>
              <h3 className="mono">Systems</h3>
              <p>Rebuild the thing so it fails better next time.</p>
            </article>
          </div>

          {/* blueprint reveal */}
          <svg className="blueprint" viewBox="0 0 520 120" aria-hidden="true">
            <path className="bp-line" d="M10 90 H130 V20 H260 V100 H390 V40 H510" />
            <path className="bp-line" d="M10 20 H70 V60 H200 V100" />
            <path className="bp-line" d="M260 20 V60 H330 V100" />
            <circle className="bp-node" cx="130" cy="20" r="3" />
            <circle className="bp-node" cx="260" cy="100" r="3" />
            <circle className="bp-node" cx="390" cy="40" r="3" />
            <text className="bp-label" x="10" y="114">SCHEMATIC · subsystem behaviour map</text>
          </svg>
        </div>
      </section>

      {/* 03 — THE NETWORK */}
      <section className="overlay overlay--left" aria-label="Capabilities" style={{ zIndex: 3 }}>
        <div className="overlay__inner">
          <p className="mono label">03 / The Network</p>
          <h2 className="heading">Capabilities</h2>
          <p className="lede">
            Eight domains, one topology. Select a node — the system will tell
            you what it is made of.
          </p>

          <div className="iso-wrap">
            <div className="iso">
              <div className="iso__plane">
                {NODES.map((n, i) => (
                  <button
                    key={n.name}
                    type="button"
                    className="iso__node"
                    data-node={i}
                    aria-label={n.name}
                    style={
                      {
                        '--x': `${NODE_COORDS[i][0]}%`,
                        '--y': `${NODE_COORDS[i][1]}%`,
                      } as CSSProperties
                    }
                  >
                    <span className="mono-num">0{i + 1}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="readout" ref={readoutRef} aria-live="polite">
            <p className="mono">Node inspection · enabled</p>
            <h3>Select a node</h3>
            <p>Hover, tap, or tab to any node above.</p>
          </div>

          <div className="readout__actions">
            <button className="hud-btn drive-btn" type="button" aria-pressed="false">
              Drive mode · Off
            </button>
            <span className="mono" style={{ color: 'var(--graphite)' }}>
              Arrow keys rotate the world while drive mode is on.
            </span>
          </div>
        </div>
      </section>

      {/* 04 — THE ARTIFACTS */}
      <section className="overlay overlay--left" aria-label="Projects" style={{ zIndex: 3 }}>
        <div className="overlay__inner">
          <p className="mono label">04 / The Artifacts</p>
          <h2 className="heading">Projects</h2>
          <p className="lede">
            Six artifacts in the universe. Drag the monuments to orbit — hover
            to activate, click to lock the dossier.
          </p>

          {/* flavor spin + exploded view */}
          <div className="artifact" aria-hidden="true">
            <span className="artifact__face artifact__face--front">C</span>
            <span className="artifact__face artifact__face--back">7</span>
            <span className="artifact__face artifact__face--right">X</span>
            <span className="artifact__face artifact__face--left">/</span>
            <span className="artifact__face artifact__face--top">0</span>
            <span className="artifact__face artifact__face--bottom">N</span>
          </div>

          <div className="overlay__controls">
            <button className="hud-btn gallery-layout-btn" type="button">
              Layout · Arc
            </button>
            <span className="mono" style={{ color: 'var(--graphite)' }}>
              3D gallery · drag to orbit
            </span>
          </div>
        </div>
      </section>

      {/* 05 — THE GRAPH */}
      <section className="overlay overlay--right" aria-label="Systems and research" style={{ zIndex: 3 }}>
        <div className="overlay__inner overlay__inner--wide">
          <p className="mono label">05 / The Graph</p>
          <h2 className="heading">Systems / Research</h2>
          <p className="lede">
            Research threads held as a constellation: vulnerability mechanics,
            behavioral signal analysis, consent as a primitive, agentic failure
            modes, detection methodology, system recovery patterns.
          </p>

          <div className="comic-wrap">
            <div className="comic">
              {RESEARCH.map((r, i) => (
                <article className="comic__panel" key={r.t}>
                  <span className="mono comic__idx">{r.no}</span>
                  <h3>{r.t}</h3>
                  <p>{r.d}</p>
                  <span className="mono comic__tag">
                    Thread {String(i + 1).padStart(2, '0')}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 — THE TIMELINE */}
      <section className="overlay overlay--left" aria-label="Experience" style={{ zIndex: 3 }}>
        <div className="overlay__inner">
          <p className="mono label">06 / The Timeline</p>
          <h2 className="heading">Experience</h2>

          <div className="road-wrap">
            <svg className="road" viewBox="0 0 80 460" preserveAspectRatio="none" aria-hidden="true">
              <path
                className="road__path"
                d="M40 10 C 70 90, 10 160, 40 230 C 70 300, 12 360, 40 450"
              />
              <circle className="road__dot" r="4" cx="40" cy="10" />
            </svg>

            <div className="timeline">
              {EXPERIENCE.map((e) => (
                <article className="timeline__item" key={e.id}>
                  <span className="mono" style={{ color: 'var(--graphite)' }}>
                    {e.period}
                  </span>
                  <div>
                    <h3>{e.title}</h3>
                    <p>
                      {e.org} — {e.note}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07 — THE EVIDENCE */}
      <section className="overlay overlay--right" aria-label="Credentials" style={{ zIndex: 3 }}>
        <div className="overlay__inner overlay__inner--wide">
          <p className="mono label">07 / The Evidence</p>
          <h2 className="heading">Credentials</h2>
          {CREDENTIALS.length > 0 ? (
            <div className="cred-grid silk">
              {CREDENTIALS.map((c) => (
                <div className="cred-cell" key={c.id}>
                  <span className="cred-cell__name">{c.name}</span>
                  <span className="mono cred-cell__issuer">{c.issuer}</span>
                  <span className="mono" style={{ color: 'var(--steel)' }}>
                    {c.ref}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="lede">
              No records in the index. Evidence is only shown when it can be
              verified — nothing is claimed that cannot be checked.
            </p>
          )}
        </div>
      </section>

      {/* 08 — THE EXIT */}
      <section className="overlay overlay--center" aria-label="Contact" style={{ zIndex: 3 }}>
        <div className="pour" aria-hidden="true" />
        <div className="overlay__inner" style={{ alignItems: 'center' }}>
          <p className="mono label">08 / The Exit</p>
          <h2 className="heading">Establish contact</h2>
          <p className="lede" style={{ textAlign: 'center' }}>
            Systems fail. I identify where, why, and how to rebuild them.
          </p>
          <div className="contact-actions">
            {CONTACT.map((c) => (
              <a
                key={c.id}
                className="contact-link"
                href={c.href}
                target={c.external ? '_blank' : undefined}
                rel={c.external ? 'noreferrer' : undefined}
              >
                {c.label} {c.external ? '↗' : ''}
              </a>
            ))}
          </div>
          <p className="mono" style={{ color: 'var(--graphite)' }}>
            Click the chamber for a ripple · Session logged
          </p>
        </div>
      </section>

      {/* 09 — END STATE */}
      <section className="overlay overlay--center" aria-label="End state" style={{ zIndex: 3 }}>
        <div className="overlay__inner" style={{ alignItems: 'center' }}>
          <p className="mono" style={{ color: 'var(--graphite)' }}>
            Session logged — the system remains running
          </p>
          <p className="heading">C0NSEN7.XYZ</p>
          <p className="mono" style={{ color: 'var(--graphite)' }}>
            Aryan Ahlawat — pull back complete
          </p>
        </div>
      </section>
    </div>
  );
}
