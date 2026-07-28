import { useEffect, useRef } from "react";
import type { ElementType, ReactNode } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DUR, EASE } from "../lib/motion";

gsap.registerPlugin(SplitText, ScrollTrigger);

interface SplitRevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Play immediately (hero) rather than waiting for scroll. */
  immediate?: boolean;
  delay?: number;
  stagger?: number;
}

/* Replaces AnimatedHeadline, which rebuilt its text imperatively by
   splitting on " ". That is what turned "Hi,I'm Sakshi" into the single
   token "Hi,I'm" — the bug was in the split, not the copy.

   Uses GSAP SplitText (free since 3.13) so real LINE boxes are measured
   rather than guessed from word positions, and `mask: "lines"` gives each
   line its own overflow clip — the text rises out of nothing instead of
   fading in place. */
export default function SplitReveal({
  children,
  as: Tag = "p",
  className,
  immediate = false,
  delay = 0,
  stagger = 0.08,
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let split: SplitText | null = null;
      let tween: gsap.core.Tween | null = null;
      let cancelled = false;

      /* Splitting before webfonts settle measures the fallback's line
         breaks, so lines land in the wrong places once Archivo swaps in. */
      document.fonts.ready.then(() => {
        if (cancelled || !ref.current) return;

        split = new SplitText(ref.current, {
          type: "lines",
          mask: "lines",
          linesClass: "split-reveal__line",
        });

        tween = gsap.from(split.lines, {
          yPercent: 110,
          duration: DUR.slower,
          ease: EASE.entrance,
          stagger,
          delay,
          scrollTrigger: immediate
            ? undefined
            : { trigger: ref.current, start: "top 85%", once: true },
        });
      });

      return () => {
        cancelled = true;
        tween?.scrollTrigger?.kill();
        tween?.kill();
        split?.revert();
      };
    });

    // Under reduce: no split, no tween, text renders as authored.
    return () => mm.revert();
  }, [immediate, delay, stagger]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
