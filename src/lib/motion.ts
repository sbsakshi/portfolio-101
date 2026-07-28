/* JS mirrors of the motion tokens in styles/tokens.css.

   Kept in sync by hand — GSAP cannot read CSS custom properties for its
   `duration`/`ease` arguments, so this is the one place duplication is
   unavoidable. If you change a --dur-* or --ease-* token, change it here
   too. Everything else must import from here rather than inlining a
   magic number, so the whole site shares one motion feel. */

/** Seconds, to match GSAP's unit. Tokens are in ms. */
export const DUR = {
  instant: 0.12,
  fast: 0.2,
  base: 0.3,
  slow: 0.5,
  slower: 0.9,
} as const;

export const EASE = {
  out: "power3.out",
  inOut: "power2.inOut",
  /** Hero entrance only — the strongest deceleration in the system. */
  entrance: "power4.out",
  /** The ONE overshoot. Magnetic CTA release, nothing else. */
  over: "elastic.out(1, 0.6)",
} as const;

export const STAGGER = 0.06;

/** Scroll-reveal defaults. `once: true` — reveals do not replay on scroll-up. */
export const REVEAL = {
  start: "top 80%",
  y: 24,
  duration: DUR.slow,
  ease: EASE.out,
  stagger: STAGGER,
} as const;
