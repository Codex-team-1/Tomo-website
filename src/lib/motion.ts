/** Motion design tokens from the Tomo design system. */
export const TOMO_EASE = [0.22, 0.61, 0.36, 1] as const;

export const TOMO_DURATION = {
  fast: 0.12,
  base: 0.22,
  slow: 0.36,
} as const;

export const pageTransitionVariants = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: TOMO_DURATION.base, ease: TOMO_EASE },
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: { duration: TOMO_DURATION.fast, ease: TOMO_EASE },
  },
};

export const cardStaggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

export const cardStaggerItem = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: TOMO_DURATION.base, ease: TOMO_EASE },
  },
};
