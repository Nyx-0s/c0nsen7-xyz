'use client';

import { useEffect, useRef } from 'react';
import { scrollState } from '@/lib/signals';
import { SECTION_COUNT } from '@/lib/sections';
import { EXPERIENCE } from '@/data/experience';
import { CREDENTIALS } from '@/data/credentials';
import { CONTACT } from '@/data/contact';

/* Spatial typography. Every word of this site lives here, in the DOM,
   layered over the world. Visibility is driven directly from scroll
   progress in one rAF loop — React never re-renders per frame. */

export default function SectionOverlays() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlays = Array.from(
      root.current?.querySelectorAll<HTMLElement>('.overlay') ?? [],
    );
    const heroLock = root.current?.querySelector<HTMLElement>('.hero-lockup');
    const hint = root.current?.querySelector<HTMLElement>('.scroll-hint');
    const timelineItems = Array.from(
      root.current?.querySelectorAll<HTMLElement>('.timeline__item') ?? [],
    );
    let raf = 0;

    const loop = () => {
      const f = scrollState.progress * (SECTION_COUNT - 1);

      overlays.forEach((el, i) => {
        const d = Math.abs(f - i);
        const opacity = Math.max(0, 1 - d * 1.55);
        const visible = opacity > 0.015;
        el.style.opacity = opacity.toFixed(3);
        el.style.visibility = visible ? 'visible' : 'hidden';
        // content drifts a half-step against the camera — depth
        el.style.transform = `translateY(${(f - i) * -26}px)`;
      });

      if (heroLock) {
        const o = Math.max(0, 1 - Math.abs(f - 1) * 1.8);
        heroLock.style.transform = `translateY(${Math.max(0, f - 1) * -40}px) scale(${0.96 + o * 0.04})`;
      }

      if (hint) {
        hint.style.opacity = scrollState.progress < 0.015 ? '1' : '0';
      }

      // experience entries light up as the camera passes their marker
      const expF = (f - 6) * (EXPERIENCE.length - 1) + (EXPERIENCE.length - 1) / 2;
      timelineItems.forEach((el, i) => {
        el.classList.toggle('is-active', Math.abs(expF - i) < 0.6);
      });

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="overlays" ref={root}>
      {/* 00 — THE VOID */}
      <section
        className="overlay overlay--center"
        aria-label="Introduction"
        style={{ zIndex: 1 }}
      >
        <div className="overlay__inner" style={{ alignItems: 'center' }}>
          <p
            className="heading"
            style={{ maxWidth: '22ch', textWrap: 'balance' }}
          >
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
      <section
        className="overlay overlay--hero"
        aria-label="Aryan Ahlawat — identity"
        id="section-hero"
        style={{ zIndex: 2 }}
      >
        <div className="overlay__inner overlay__inner--wide hero-lockup">
          <p className="mono" style={{ color: 'var(--graphite)' }}>
            Cybersecurity / Systems / Automation / Research
          </p>
          <h1 className="monument">Aryan Ahlawat</h1>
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
      <section
        className="overlay overlay--right"
        aria-label="About"
        style={{ zIndex: 3 }}
      >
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
        </div>
      </section>

      {/* 03 — THE NETWORK */}
      <section
        className="overlay overlay--left"
        aria-label="Capabilities"
        style={{ zIndex: 3 }}
      >
        <div className="overlay__inner">
          <p className="mono label">03 / The Network</p>
          <h2 className="heading">Capabilities</h2>
          <p className="lede">
            Eight domains, one topology. Hover a node — the system will tell
            you what it is made of.
          </p>
          <p className="mono" style={{ color: 'var(--graphite)' }}>
            Node inspection — enabled
          </p>
        </div>
      </section>

      {/* 04 — THE ARTIFACTS */}
      <section
        className="overlay overlay--hero"
        aria-label="Projects"
        style={{ zIndex: 3 }}
      >
        <div className="overlay__inner">
          <p className="mono label">04 / The Artifacts</p>
          <h2 className="heading">Projects</h2>
          <p className="lede">
            Six artifacts in the universe. Hover to activate — click to lock
            the dossier.
          </p>
        </div>
      </section>

      {/* 05 — THE GRAPH */}
      <section
        className="overlay overlay--right"
        aria-label="Systems and research"
        style={{ zIndex: 3 }}
      >
        <div className="overlay__inner">
          <p className="mono label">05 / The Graph</p>
          <h2 className="heading">Systems / Research</h2>
          <p className="lede">
            Research threads held as a constellation: vulnerability mechanics,
            behavioral signal analysis, consent as a primitive, agentic failure
            modes, detection methodology, system recovery patterns.
          </p>
        </div>
      </section>

      {/* 06 — THE TIMELINE */}
      <section
        className="overlay overlay--left"
        aria-label="Experience"
        style={{ zIndex: 3 }}
      >
        <div className="overlay__inner">
          <p className="mono label">06 / The Timeline</p>
          <h2 className="heading">Experience</h2>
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
      </section>

      {/* 07 — THE EVIDENCE */}
      <section
        className="overlay overlay--right"
        aria-label="Credentials"
        style={{ zIndex: 3 }}
      >
        <div className="overlay__inner overlay__inner--wide">
          <p className="mono label">07 / The Evidence</p>
          <h2 className="heading">Credentials</h2>
          {CREDENTIALS.length > 0 ? (
            <div className="cred-grid">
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
      <section
        className="overlay overlay--center"
        aria-label="Contact"
        style={{ zIndex: 3 }}
      >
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
        </div>
      </section>

      {/* 09 — END STATE */}
      <section
        className="overlay overlay--center"
        aria-label="End state"
        style={{ zIndex: 3 }}
      >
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
