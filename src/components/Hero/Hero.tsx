import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import FlameReveal from "./FlameReveal";
import SplitReveal from "../SplitReveal";
import CtaButton from "../CtaButton";
import { site } from "../../content";
import { useParallax } from "../../lib/useParallax";
import { useMagnetic } from "../../lib/useMagnetic";
import { DUR, EASE } from "../../lib/motion";
import "./Hero.css";

interface HeroProps {
  baseImage: string;
  flameImage: string;
  /** The .portal-from element that owns this hero's scroll range. */
  scrollTargetRef: RefObject<HTMLDivElement>;
}

export default function Hero({
  baseImage,
  flameImage,
  scrollTargetRef,
}: HeroProps) {
  const nameRef = useRef<HTMLHeadingElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const magnetRef = useRef<HTMLSpanElement>(null);
  const [loaded, setLoaded] = useState(false);

  useMagnetic(magnetRef);

  const [first, ...rest] = site.name.split(" ");
  const last = rest.join(" ");

  /* `loaded` is driven by FlameReveal's real <img> onLoad rather than a
     `new Image()` preload. The old approach downloaded the PNGs even
     though <picture> resolves to AVIF for most browsers — 448 KB nobody
     rendered. Safety net: reveal anyway after 4s. */
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 4000);
    return () => clearTimeout(t);
  }, []);

  /* C2: targets the portrait, a CHILD of .portal-stage. PortalTransition
     writes and clears inline transform/filter on the stage itself every
     frame, so tweening the stage would be stomped.
     The name no longer parallaxes — it is inline copy now, not a
     decorative background layer, so moving it would shift the reading
     column as you scroll. */
  useParallax(portraitRef, {
    trigger: scrollTargetRef,
    from: "0%",
    to: "-8%",
    start: "top top",
    end: "bottom bottom",
  });

  // Meta row fades up once the portrait has resolved. The name handles
  // itself via SplitReveal — that is the 2-elements-per-view budget.
  useEffect(() => {
    if (!loaded) return;
    const el = copyRef.current?.querySelector(".hero__meta");
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const t = gsap.from(el, {
        opacity: 0,
        y: 12,
        duration: DUR.slow,
        ease: EASE.out,
        delay: 0.5,
      });
      return () => t.kill();
    });
    return () => mm.revert();
  }, [loaded]);

  return (
    <section className="portal-stage hero" id="top">
      <div className="hero__portrait" ref={portraitRef}>
        <FlameReveal
          baseImage={baseImage}
          flameImage={flameImage}
          baseAlt={site.name}
          loaded={loaded}
          onReady={() => setLoaded(true)}
        />
      </div>

      {/* Safety net only, for the ~900-1100px band where the copy column and
          the portrait column start to overlap. The primary contrast fix is
          the grid: copy sits on the page ground at 15.5:1. */}
      <div className="hero__scrim" aria-hidden="true" />

      <div className="hero__copy" ref={copyRef}>
        <p className="hero__eyebrow label">{site.role}</p>

        {/* The NAME carries the display size. The tagline used to be the
            h1 at --step-4, which meant a 15-word sentence rendered at up
            to 120px and swamped the entire viewport. */}
        <h1 className="hero__name" ref={nameRef}>
          <span className="hero__name-line">{first.toUpperCase()}</span>
          <span className="hero__name-line">{last.toUpperCase()}</span>
        </h1>

        <SplitReveal as="p" className="hero__tagline" immediate delay={0.35}>
          {site.meta.description.replace(/^Full stack developer\.\s*/, "")}
        </SplitReveal>

        <div className="hero__meta">
          <div className="hero__actions">
            <span className="hero__magnet" ref={magnetRef}>
              <CtaButton href="#work">View work</CtaButton>
            </span>
            <CtaButton href={`mailto:${site.email}`} variant="ghost">
              Email me
            </CtaButton>
          </div>
        </div>
      </div>

      {/* Own grid row — it used to share row 1 with the copy column and
          collided with it whenever the copy ran tall. */}
      <div className="hero__foot" aria-hidden="true">
        <span className="label">Scroll ↓</span>
        <span className="label">{site.location}</span>
      </div>
    </section>
  );
}
