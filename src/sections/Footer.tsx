import { scrollToTarget } from '../lib/motion';

/** Footer (Figma node 7:49) — 1440 × 79 */
export default function Footer() {
  return (
    <footer
      className="relative h-[79px] w-[1440px] bg-[#d0c5b4] font-['Be_Vietnam_Pro:Medium'] text-[12px] tracking-[0.7px] text-[#241d20] [word-break:break-word]"
      data-node-id="7:49"
    >
      <p className="absolute left-[72px] top-[30px] w-[526px] leading-[19px] not-italic" data-node-id="7:106">
        JOJI / THE ART OF FEELING
      </p>
      <button
        type="button"
        onClick={() => scrollToTarget('top')}
        className="font-arrow-fallback absolute left-[1062px] top-[30px] block w-[306px] cursor-pointer whitespace-pre-wrap text-right font-medium leading-[19px] transition-opacity duration-300 hover:opacity-60"
        style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100' }}
        data-node-id="7:114"
      >
        {`↑  VỀ ĐẦU TRANG`}
      </button>
    </footer>
  );
}
