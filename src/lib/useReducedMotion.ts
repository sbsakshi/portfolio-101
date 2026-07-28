import { useEffect, useState } from "react";

/* The global @media (prefers-reduced-motion) block in styles/base.css
   neutralises CSS animation and transition ONLY. It does not stop GSAP,
   requestAnimationFrame, or canvas work. Every animating component must
   consult this hook (or gsap.matchMedia) in addition.

   Subscribes to `change`, so toggling the OS setting takes effect live
   rather than only on reload. */

const QUERY = "(prefers-reduced-motion: reduce)";

function read(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(QUERY).matches;
}

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(read);

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    setReduced(mq.matches);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/** True only for a real mouse. Gates the custom cursor and the flame's
    cursor-follow — a coarse pointer gets the drift fallback instead. */
export function usePointerFine(): boolean {
  const [fine, setFine] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(pointer: fine)").matches;
  });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const onChange = (e: MediaQueryListEvent) => setFine(e.matches);
    mq.addEventListener("change", onChange);
    setFine(mq.matches);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return fine;
}
