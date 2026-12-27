/**
 * Shared GPU-accelerated motion tokens for CodeNapkin.
 * Uses transform & opacity only so animations stay locked at 60fps
 * without adding extra runtime bundle weight.
 */

export const MOTION_EASE = {
  /** Calm editorial deceleration (never bouncy or cartoonish). */
  editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
  /** Tactile micro-interaction ease for hovers, pills & buttons. */
  micro: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
} as const;

export const MOTION_DURATION_MS = {
  hover: 160,
  modal: 280,
  section: 320,
  crossFade: 320,
  drawer: 380,
  curtain: 700,
} as const;

export const MOTION_TRANSITION = {
  hover: `transform ${MOTION_DURATION_MS.hover}ms ${MOTION_EASE.micro}, opacity ${MOTION_DURATION_MS.hover}ms ${MOTION_EASE.micro}, border-color ${MOTION_DURATION_MS.hover}ms ${MOTION_EASE.micro}, background-color ${MOTION_DURATION_MS.hover}ms ${MOTION_EASE.micro}`,
  section: `transform ${MOTION_DURATION_MS.section}ms ${MOTION_EASE.editorial}, opacity ${MOTION_DURATION_MS.section}ms ${MOTION_EASE.editorial}`,
  crossFade: `transform ${MOTION_DURATION_MS.crossFade}ms ${MOTION_EASE.editorial}, opacity ${MOTION_DURATION_MS.crossFade}ms ${MOTION_EASE.editorial}`,
  drawer: `transform ${MOTION_DURATION_MS.drawer}ms ${MOTION_EASE.editorial}`,
  modal: `transform ${MOTION_DURATION_MS.modal}ms ${MOTION_EASE.editorial}, opacity ${MOTION_DURATION_MS.modal}ms ${MOTION_EASE.editorial}`,
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
