export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;
export const SMOOTH_EASE = [0.25, 1, 0.5, 1] as const;

export const TRANSITION_DEFAULTS = {
  duration: 0.6,
  ease: EDITORIAL_EASE,
};

export const FADE_UP_VARIANTS = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: TRANSITION_DEFAULTS },
};
