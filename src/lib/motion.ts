import Lenis from 'lenis';

export const HEADER_HEIGHT = 74;
export const CHAPTERS = ['origin', 'rebirth', 'sound', 'loneliness', 'beyond'] as const;
export type ChapterId = (typeof CHAPTERS)[number];

let lenis: Lenis | null = null;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Smoothly scroll to a chapter (offset by the sticky header) or to the very top. */
export function scrollToTarget(id: ChapterId | 'top') {
  if (id === 'top') {
    if (lenis) lenis.scrollTo(0, { duration: 2 });
    else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    lenis.scrollTo(el, { offset: -HEADER_HEIGHT, duration: 1.8 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

type ParallaxItem = { el: HTMLElement; speed: number; min: number; max: number; hero: boolean; top: number; height: number };
type ChapterItem = { top: number; height: number };

type MotionOptions = {
  onFrame: (state: { progress: number[]; active: number }) => void;
};

/**
 * Starts smooth scrolling, scroll-triggered reveals, image parallax and chapter progress.
 * Every effect is transform / opacity / clip-path only, so layout never shifts.
 */
export function startMotion({ onFrame }: MotionOptions) {
  const root = document.documentElement;
  const reduced = prefersReducedMotion();
  root.classList.add('has-motion');

  // ---- Smooth scroll ----
  if (!reduced) {
    lenis = new Lenis({ duration: 1.25, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
  }

  // ---- Measurements (cached; recomputed on resize / load) ----
  let parallax: ParallaxItem[] = [];
  let chapters: ChapterItem[] = [];
  // Pending scroll-triggered reveals (one-shot), with cached document offsets.
  let reveals: { el: HTMLElement; top: number; bottom: number }[] = [];
  const docTop = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY;

  const measure = () => {
    reveals = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)')).map((el) => {
      const top = docTop(el);
      return { el, top, bottom: top + el.offsetHeight };
    });
    parallax = reduced
      ? []
      : Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]')).map((el) => {
          const frame = (el.closest('[data-parallax-frame]') as HTMLElement) ?? el.parentElement!;
          return {
            el,
            speed: Number(el.dataset.parallax),
            min: Number(el.dataset.parallaxMin ?? -9999),
            max: Number(el.dataset.parallaxMax ?? 9999),
            hero: el.dataset.parallaxHero !== undefined,
            top: docTop(frame),
            height: frame.offsetHeight,
          };
        });
    chapters = CHAPTERS.map((id) => {
      const el = document.getElementById(id)!;
      return { top: docTop(el), height: el.offsetHeight };
    });
  };

  const update = () => {
    const y = window.scrollY;
    const vh = window.innerHeight;

    if (reveals.length) {
      const trigger = y + vh * 0.9;
      reveals = reveals.filter((r) => {
        if (r.top < trigger && r.bottom > y) {
          r.el.classList.add('is-in');
          return false;
        }
        // Anything already scrolled past (e.g. after an anchor jump) is revealed too.
        if (r.bottom <= y) {
          r.el.classList.add('is-in');
          return false;
        }
        return true;
      });
    }

    for (const p of parallax) {
      let offset: number;
      if (p.hero) {
        offset = y * p.speed;
      } else {
        // 0 when the frame is centred in the viewport → exact Figma crop.
        offset = (y + vh / 2 - (p.top + p.height / 2)) * p.speed;
      }
      offset = Math.min(p.max, Math.max(p.min, offset));
      p.el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    }

    const readLine = y + HEADER_HEIGHT;
    const progress = chapters.map((c) => {
      const span = Math.max(1, c.height - (vh - HEADER_HEIGHT));
      return Math.min(1, Math.max(0, (readLine - c.top) / span));
    });
    let active = 0;
    chapters.forEach((c, i) => {
      if (readLine >= c.top - 2) active = i;
    });
    onFrame({ progress, active });
  };

  measure();
  // Let the hidden initial state paint first so the opening reveal transitions.
  const startTimer = window.setTimeout(update, 80);

  let rafId = 0;
  const loop = (time: number) => {
    lenis?.raf(time);
    rafId = requestAnimationFrame(loop);
  };
  rafId = requestAnimationFrame(loop);

  const onScroll = () => update();
  if (lenis) lenis.on('scroll', onScroll);
  else window.addEventListener('scroll', onScroll, { passive: true });

  const onResize = () => {
    measure();
    update();
  };
  window.addEventListener('resize', onResize);
  window.addEventListener('load', onResize);
  document.fonts?.ready.then(onResize);

  return () => {
    cancelAnimationFrame(rafId);
    window.clearTimeout(startTimer);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
    window.removeEventListener('load', onResize);
    lenis?.destroy();
    lenis = null;
    root.classList.remove('has-motion');
  };
}
