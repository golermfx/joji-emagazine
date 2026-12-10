import { forwardRef } from 'react';
import { scrollToTarget, type ChapterId } from '../lib/motion';

const ITEMS: { id: ChapterId; label: string; left: number; node: string }[] = [
  { id: 'origin', label: '01 / ORIGIN', left: 209, node: '7:69' },
  { id: 'rebirth', label: '02 / REBIRTH', left: 412, node: '7:72' },
  { id: 'sound', label: '03 / SOUND', left: 615, node: '7:75' },
  { id: 'loneliness', label: '04 / LONELINESS', left: 818, node: '7:78' },
  { id: 'beyond', label: '05 / BEYOND', left: 1021, node: '7:81' },
];

type HeaderProps = { active: number };

/** Sticky chapter index (Figma node 7:42). Fill bars are driven imperatively by ref. */
const Header = forwardRef<HTMLDivElement, HeaderProps>(function Header({ active }, fillsRef) {
  return (
    <header
      id="top"
      className="sticky top-0 z-50 h-[74px] w-[1440px] overflow-clip bg-[#101010]"
      data-node-id="7:42"
    >
      <nav
        ref={fillsRef}
        aria-label="Chương"
        className="absolute left-[120px] top-[16px] h-[42px] w-[1200px] overflow-clip"
        data-node-id="7:68"
      >
        <button
          type="button"
          onClick={() => scrollToTarget('origin')}
          className="absolute left-[6px] top-[6px] block w-[173px] cursor-pointer text-left font-['Bodoni_Moda:Regular'] text-[36px] font-normal leading-[0.84] tracking-[-2.52px] text-[#e6e1d8] [word-break:break-word]"
          data-node-id="2001:3"
        >
          JOJI
        </button>

        {ITEMS.map((item, i) => {
          const isActive = i === active;
          return (
            <div
              key={item.id}
              className="absolute top-[6.5px] h-[29px] w-[179px] overflow-clip"
              style={{ left: item.left }}
              data-node-id={item.node}
            >
              <button
                type="button"
                onClick={() => scrollToTarget(item.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`absolute left-0 top-0 block cursor-pointer whitespace-nowrap text-left font-['Playfair_Display:Regular'] text-[12px] font-normal leading-[1.55] tracking-[0.12px] transition-colors duration-500 hover:text-[#e6e1d8] ${
                  isActive ? 'text-[#e6e1d8]' : 'text-[#aba69f]'
                }`}
              >
                {item.label}
              </button>
              <div className="absolute left-0 top-[27px] h-[2px] w-[179px] bg-[#504346]">
                <div data-chapter-fill className="chapter-fill absolute inset-0 bg-[#e6e1d8]" />
              </div>
            </div>
          );
        })}
      </nav>
    </header>
  );
});

export default Header;
