/**
 * Framer Motion v12 — ease must be its own Easing union type.
 * Using `as const` + explicit cast avoids the TS2322 error.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function fadeUp(delay = 0): Record<string, any> {
  return {
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function fadeUpCond(inView: boolean, delay = 0): Record<string, any> {
  return {
    initial: { opacity: 0, y: 28 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
    transition: { duration: 0.75, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  };
}
