import { useEffect } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ParallaxOptions {
  /** Element that scrolls. Defaults to the target's own scroll range. */
  trigger?: RefObject<HTMLElement>;
  /** Travel across the full range. Accepts px ("120") or "%" / "vh" units. */
  from: string | number;
  to: string | number;
  start?: string;
  end?: string;
}

/* Replaces framer-motion's useScroll + useTransform, which was the only
   reason framer-motion was in the dependency list.

   IMPORTANT (C2): never point this at .portal-stage or at the portal's
   `to` section root. PortalTransition writes AND clears inline transform
   and filter on those two elements every frame, so any tween on them is
   stomped. Animate their children instead. */

export function useParallax(
  target: RefObject<HTMLElement>,
  { trigger, from, to, start = "top bottom", end = "bottom top" }: ParallaxOptions
) {
  useEffect(() => {
    const el = target.current;
    if (!el) return;

    // Reduced motion: no parallax at all, and no rAF left running.
    // matchMedia auto-reverts when the OS setting flips.
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tween = gsap.fromTo(
        el,
        { y: from },
        {
          y: to,
          ease: "none",
          scrollTrigger: {
            trigger: trigger?.current ?? el,
            start,
            end,
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(el, { clearProps: "transform" });
      };
    });

    return () => mm.revert();
  }, [target, trigger, from, to, start, end]);
}

/** Call after content that changes page height mounts. */
export const refreshScrollTriggers = () => ScrollTrigger.refresh();
