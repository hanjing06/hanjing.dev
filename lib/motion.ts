import type { Variants } from 'framer-motion';

type CubicBezier = [number, number, number, number];

/** Plain ease (CSS `ease`): the page-entry focus-in. */
export const easeFade: CubicBezier = [0.25, 0.1, 0.25, 1];

/** Parent variant that staggers its `fadeUp` children into view. */
export function staggerContainer(
  staggerChildren = 0.14,
  delayChildren = 0.05,
): Variants {
  return {
    hidden: {},
    show: {
      transition: { staggerChildren, delayChildren },
    },
  };
}

/** How long a page's pieces take to settle in. */
export const settle = 0.3;

/**
 * Child variant: a quick focus-in, a slight blur clearing as it fades up
 * from transparent, so moving between pages reads as the words sharpening
 * in place rather than anything moving. Opacity and filter both stay on the
 * GPU; the old rise repainted every frame and stuttered.
 */
export function createFadeUp(delay?: number): Variants {
  return {
    hidden: { opacity: 0, filter: 'blur(4px)' },
    show: {
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        duration: settle,
        ...(delay === undefined ? {} : { delay }),
        ease: easeFade,
      },
    },
  };
}

export const fadeUp = createFadeUp();

/** Container used by top-level pages (home, about, blog). */
export const pageContainer = staggerContainer(0.04, 0);
/** Container used by long-form project write-ups. */
export const articleContainer = staggerContainer(0.03, 0);
