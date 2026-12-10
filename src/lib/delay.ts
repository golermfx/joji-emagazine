import type { CSSProperties } from 'react';

/** Stagger delay for a [data-reveal] element. */
export const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;
