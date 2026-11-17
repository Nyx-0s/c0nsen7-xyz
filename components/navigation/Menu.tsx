'use client';

import { useStore } from '@/lib/mini-store';
import { uiStore } from '@/lib/ui-store';
import { scrollToSection } from '@/lib/scroll';
import { SECTION_COUNT } from '@/lib/sections';

/* The menu is a HUD panel, not a page change. Selecting an item
   flies the camera through the world to that section's anchor. */

const ITEMS: { index: number; label: string; tag: string }[] = [
  { index: 2, label: 'About', tag: 'The Architect' },
  { index: 3, label: 'Systems', tag: 'The Network' },
  { index: 4, label: 'Projects', tag: 'The Artifacts' },
  { index: 6, label: 'Experience', tag: 'The Timeline' },
  { index: 7, label: 'Credentials', tag: 'The Evidence' },
  { index: 8, label: 'Contact', tag: 'The Exit' },
];

export default function Menu() {
  const { menuOpen } = useStore(uiStore);

  return (
    <div
      className={`menu${menuOpen ? ' is-open' : ''}`}
      aria-hidden={!menuOpen}
      id="system-menu"
    >
      <div
        className="menu__scrim"
        onClick={() => uiStore.set({ menuOpen: false })}
      />
      <nav className="menu__panel" aria-label="System navigation">
        <ul className="menu__list">
          {ITEMS.map((item, i) => (
            <li key={item.label}>
              <button
                type="button"
                className="menu__item"
                style={{ transitionDelay: menuOpen ? `${120 + i * 55}ms` : '0ms' }}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => {
                  uiStore.set({ menuOpen: false });
                  scrollToSection(item.index, SECTION_COUNT);
                }}
              >
                <span className="menu__item-idx">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{item.label}</span>
                <span className="menu__item-tag mono">{item.tag}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mono" style={{ color: 'var(--graphite)' }}>
          <div>C0NSEN7.XYZ — Classified system simulation</div>
          <div>Esc to close · Scroll to traverse</div>
        </div>
      </nav>
    </div>
  );
}
