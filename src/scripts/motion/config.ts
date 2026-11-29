export const duration = {
  fast: 0.12,
  normal: 0.2,
  slow: 0.3,
  reveal: 0.6,
  feature: 1.1,
} as const;

export const ease = {
  enter: "expo.out",
  out: "power4.out",
  move: "power3.inOut",
  scrub: "none",
} as const;

export const stagger = {
  lines: 0.08,
  items: 0.06,
  plates: 0.18,
} as const;

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
