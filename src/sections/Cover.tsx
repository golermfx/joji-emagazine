import { assets } from '../lib/assets';
import { d } from '../lib/delay';
import { scrollToTarget } from '../lib/motion';

/** Cover (Figma node 7:43) — 1440 × 752 */
export default function Cover() {
  return (
    <section className="relative h-[752px] w-[1440px] bg-[#101010]" data-node-id="7:43" aria-label="Cover">
      {/* Portrait: frame-exact crop (895 × 752) from the full-resolution original, kept sharp */}
      <div
        className="absolute left-[545px] top-0 h-[752px] w-[895px]"
        data-node-id="7:85"
        data-reveal="soft"
        style={d(0)}
      >
        <div className="absolute inset-0 overflow-hidden" data-parallax-frame>
          <img
            alt="Joji"
            src={assets.coverJoji}
            width={895}
            height={752}
            className="pointer-events-none absolute left-0 top-0 block max-w-none"
            data-parallax="0.3"
            data-parallax-hero
            data-parallax-min="0"
            data-parallax-max="600"
          />
        </div>
      </div>
      <div
        className="absolute left-[508px] top-0 h-[752px] w-[224px] bg-gradient-to-r from-[#101010] from-[39.423%] to-[#00000000] to-[96.154%]"
        data-node-id="2008:240"
      />
      <img
        alt=""
        src={assets.coverGrain}
        width={1440}
        height={752}
        className="pointer-events-none absolute left-0 top-0 block max-w-none"
        data-node-id="7:87"
      />

      <p
        className="absolute left-[72px] top-[196px] w-[416px] font-['Be_Vietnam_Pro:Medium'] text-[12px] leading-[19px] tracking-[0.7px] text-[#aba69f] not-italic [word-break:break-word]"
        data-node-id="7:94"
        data-reveal="fade"
        style={d(150)}
      >
        GEORGE MILLER
      </p>
      <h1
        className="absolute left-[65px] top-[190px] w-[746px] bg-clip-text font-['Bodoni_Moda:Regular'] text-[322px] font-normal leading-[335px] tracking-[-13px] text-transparent [word-break:break-word]"
        style={{
          backgroundImage:
            'linear-gradient(-78.8137510040267deg, rgb(230, 225, 216) 4.708%, rgb(194, 147, 138) 44.567%, rgb(150, 49, 40) 95.922%)',
          ...d(300),
        }}
        data-node-id="7:95"
        data-reveal="text"
      >
        JOJI
      </h1>
      <p
        className="absolute left-[77px] top-[499px] w-[416px] font-['Be_Vietnam_Pro:Medium'] text-[15px] leading-[23px] tracking-[2.4px] text-[#d59b9b] not-italic [word-break:break-word]"
        data-node-id="7:96"
        data-reveal="fade"
        style={d(650)}
      >
        THE ART OF FEELING
      </p>
      <p
        className="absolute left-[77px] top-[534px] w-[500px] font-['Playfair_Display:Italic'] text-[31px] font-normal italic leading-[43px] text-[#e6e1d8] [word-break:break-word]"
        data-node-id="7:97"
        data-reveal="fade"
        style={d(800)}
      >
        Nghệ thuật của những nỗi buồn.
      </p>
      <div
        className="absolute left-[72px] top-[668px] h-px w-[416px] bg-[#e6e1d8]"
        data-node-id="2007:3"
        data-reveal="line-x"
        style={d(950)}
      />
      <button
        type="button"
        onClick={() => scrollToTarget('origin')}
        className="font-arrow-fallback absolute left-[72px] top-[689px] block w-[306px] cursor-pointer whitespace-pre-wrap text-left text-[12px] font-medium leading-[19px] tracking-[0.7px] text-[#e6e1d8] [word-break:break-word]"
        style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100', ...d(1100) }}
        data-node-id="7:101"
        data-reveal="fade"
      >
        {`↓  CUỘN XUỐNG`}
      </button>
    </section>
  );
}
