import { useLayoutEffect, useRef, useState } from 'react';
import Header from './components/Header';
import { startMotion } from './lib/motion';
import Cover from './sections/Cover';
import Origin from './sections/Origin';
import Rebirth from './sections/Rebirth';
import Sound from './sections/Sound';
import Loneliness from './sections/Loneliness';
import Beyond from './sections/Beyond';
import Footer from './sections/Footer';

/**
 * JOJI eMagazine — fixed 1440px desktop canvas (Figma frame 7:2).
 * Centred on wide screens; scrolls horizontally on narrower ones instead of reflowing.
 */
export default function App() {
  const navRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useLayoutEffect(() => {
    const fills = Array.from(navRef.current?.querySelectorAll<HTMLElement>('[data-chapter-fill]') ?? []);
    return startMotion({
      onFrame: ({ progress, active: next }) => {
        progress.forEach((p, i) => {
          if (fills[i]) fills[i].style.transform = `scaleX(${p.toFixed(4)})`;
        });
        if (next !== activeRef.current) {
          activeRef.current = next;
          setActive(next);
        }
      },
    });
  }, []);

  return (
    <div className="relative mx-auto w-[1440px] overflow-x-clip bg-white" data-node-id="7:2">
      <Header ref={navRef} active={active} />
      <main className="relative h-[10036px] w-[1440px] bg-[#e6e1d8]" data-node-id="21:17">
        <Cover />
        <Origin />
        <Rebirth />
        <Sound />
        <Loneliness />
        <Beyond />
        <Footer />
      </main>
    </div>
  );
}
