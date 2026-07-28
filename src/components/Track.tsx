import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeader from "./SectionHeader";
import { track } from "../content";
import { REVEAL } from "../lib/motion";
import "./Track.css";

/* A changelog, not a timeline with dots. Reverse-chronological, mono
   dates, and a `learned` line per entry — that line is the whole reason
   this reads as a person rather than a résumé paste.

   Entries without a resolved date are dropped rather than rendered with a
   placeholder: "2025.??" on a live site is worse than one fewer row. */
export default function Track() {
  const listRef = useRef<HTMLOListElement>(null);

  const entries = [...track]
    .filter((e) => !e.date.includes("?"))
    // Ongoing roles first, then reverse-chronological within each group.
    .sort(
      (a, b) =>
        Number(Boolean(b.current)) - Number(Boolean(a.current)) ||
        b.date.localeCompare(a.date)
    );

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = gsap.utils.toArray<HTMLElement>(".track__item", list);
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
  }, [entries.length]);

  if (entries.length === 0) return null;

  return (
    <section className="track" id="track">
      <div className="track__inner">
        <SectionHeader index="05" label="Track" heading="Where I've worked." />

        <ol className="track__list" ref={listRef}>
          {entries.map((entry) => (
            <li className="track__item" key={entry.date}>
              <span className="track__date">
                {entry.date}
                {entry.current && (
                  <span className="track__present"> — present</span>
                )}
              </span>
              <div className="track__body">
                <p className="track__event">{entry.event}</p>
                {entry.learned && (
                  <p className="track__learned">
                    <span className="track__learned-key">learned</span>
                    {entry.learned}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
