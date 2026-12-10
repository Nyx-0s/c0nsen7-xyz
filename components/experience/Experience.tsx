'use client';

import dynamic from 'next/dynamic';
import { useSmoothScroll } from '@/lib/scroll';
import { usePointerTrack } from '@/lib/pointer';
import { useArmCursor, useInteractionKeys } from '@/lib/interaction';

import Preloader from '@/components/preloader/Preloader';
import Cursor from '@/components/cursor/Cursor';
import NavFrame from '@/components/navigation/NavFrame';
import Menu from '@/components/navigation/Menu';
import SectionOverlays from '@/components/ui/SectionOverlays';
import HoverCard from '@/components/ui/HoverCard';
import Dossier from '@/components/ui/Dossier';
import SignatureEffects from '@/components/effects/SignatureEffects';

import { SECTION_COUNT } from '@/lib/sections';

/* WebGL never renders on the server — the world is client-only. */
const World = dynamic(() => import('@/scene/World'), { ssr: false });

/* Experience: the whole site. A fixed canvas is the environment;
   a tall invisible body provides the scroll; the DOM carries every
   word, so text stays readable, selectable and accessible. */
export default function Experience() {
  useSmoothScroll();
  usePointerTrack();
  useInteractionKeys();
  useArmCursor();

  return (
    <>
      <a className="skip-link" href="#section-hero">
        Skip to content
      </a>

      <World />

      <main className="scroll-space" style={{ height: `${SECTION_COUNT * 100}vh` }}>
        <SectionOverlays />
      </main>

      <NavFrame />
      <Menu />
      <HoverCard />
      <Dossier />
      <SignatureEffects />
      <Cursor />
      <Preloader />
    </>
  );
}
