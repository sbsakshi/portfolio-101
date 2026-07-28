import { useEffect, useRef } from "react";
import gsap from "gsap";
import { DUR, EASE, REVEAL } from "../lib/motion";
import "./SectionHeader.css";

interface SectionHeaderProps {
  /** Two digits, e.g. "02". Authored so reordering is deliberate. */
  index: string;
  /** Mono label, uppercased in CSS. e.g. "Work". */
  label: string;
  heading: string;
  /** Optional standfirst under the heading. */
  lead?: string;
}

/* Used by every section. Two animated elements per view, which is the
   whole budget the UX rules allow — so sections must not add more. */
export default function SectionHeader({
  index,
  label,
  heading,
  lead,
}: SectionHeaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".section-header__label", {
          opacity: 0,
          x: 8,
          duration: DUR.slow,
          ease: EASE.out,
          scrollTrigger: { trigger: root, start: REVEAL.start, once: true },
        });
        gsap.from(".section-header__heading", {
          opacity: 0,
          yPercent: 40,
          duration: DUR.slower,
          ease: EASE.entrance,
          delay: 0.08,
          scrollTrigger: { trigger: root, start: REVEAL.start, once: true },
        });
      }, root);
      return () => ctx.revert();
    });

    // Under reduce: nothing animates and nothing is left at opacity 0.
    return () => mm.revert();
  }, []);

  return (
    <div className="section-header" ref={rootRef}>
      <p className="section-header__label label">
        <span aria-hidden="true">{index}</span>
        <span className="section-header__slash" aria-hidden="true">
          /
        </span>
        {label}
      </p>
      <div className="section-header__mask">
        <h2 className="section-header__heading">{heading}</h2>
      </div>
      {lead && <p className="section-header__lead">{lead}</p>}
    </div>
  );
}
