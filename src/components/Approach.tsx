import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "./SectionHeader";
import { approach } from "../content";
import { REVEAL } from "../lib/motion";
import "./Approach.css";

/* The highest-leverage anti-generic section on the site. Every statement
   is compressed from Sakshi's own resume and project writeups, so these
   are positions already held and shipped — not filler. */
export default function Approach() {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = gsap.utils.toArray<HTMLElement>(".approach__item", list);
      gsap.set(items, { opacity: 0, y: REVEAL.y });

      const batch = ScrollTrigger.batch(items, {
        start: REVEAL.start,
        once: true,
        onEnter: (targets) =>
          gsap.to(targets, {
            opacity: 1,
            y: 0,
            duration: REVEAL.duration,
            ease: REVEAL.ease,
            stagger: REVEAL.stagger,
          }),
      });

      return () => {
        batch.forEach((t) => t.kill());
        gsap.set(items, { clearProps: "opacity,transform" });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="approach" id="approach">
      <div className="approach__inner">
        <SectionHeader
          index="03"
          label="Approach"
          heading="Six things I'll argue about."
        />

        <ol className="approach__list" ref={listRef}>
          {approach.map((item) => (
            <li className="approach__item" key={item.index}>
              <span className="approach__index" aria-hidden="true">
                {item.index}
              </span>
              <p className="approach__statement">{item.statement}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
