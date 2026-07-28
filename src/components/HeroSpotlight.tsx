import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import AnimatedHeadline from "./AnimatedHeadline";
import CtaButton from "./CtaButton";
import { site } from "../content";
import { useParallax } from "../lib/useParallax";
import "./HeroSpotlight.css";

interface HeroSpotlightProps {
  baseImage: string;
  flameImage: string;
  /** The .portal-from element that owns this hero's scroll range.
      Owned by App so the portal contract stays out of this component. */
  scrollTargetRef: RefObject<HTMLDivElement>;
}

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = src;
  });
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 6H20M4 12H20M4 18H20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6L18 18M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function HeroSpotlight({
  baseImage,
  flameImage,
  scrollTargetRef,
}: HeroSpotlightProps) {
  const flameLayerRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Was framer-motion useScroll + useTransform. C2: this targets the giant
  // wordmark, a CHILD of .portal-stage — never the stage itself.
  useParallax(nameRef, {
    trigger: scrollTargetRef,
    from: "45%",
    to: "0%",
    start: "top top",
    end: "bottom bottom",
  });

  useEffect(() => {
    let cancelled = false;

    Promise.all([preloadImage(baseImage), preloadImage(flameImage)])
      .then(() => {
        if (!cancelled) setImagesLoaded(true);
      })
      .catch(() => {
        if (!cancelled) setImagesLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, [baseImage, flameImage]);

  useEffect(() => {
    const el = flameLayerRef.current;
    if (!el) return;

    const getRelative = (clientX: number, clientY: number) => {
      const rect = el.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const initialRect = el.getBoundingClientRect();
    const mouse = { x: initialRect.width / 2, y: initialRect.height / 2 };
    const smooth = { x: mouse.x, y: mouse.y };

    el.style.setProperty("--x", `${mouse.x}px`);
    el.style.setProperty("--y", `${mouse.y}px`);

    const handleMove = (clientX: number, clientY: number) => {
      const relative = getRelative(clientX, clientY);
      mouse.x = relative.x;
      mouse.y = relative.y;
    };

    const handleMouseMove = (e: MouseEvent) => {
      handleMove(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) handleMove(touch.clientX, touch.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchstart", handleTouchMove, { passive: true });

    let rafId: number;
    const LERP_FACTOR = 0.1;

    const tick = () => {
      smooth.x += (mouse.x - smooth.x) * LERP_FACTOR;
      smooth.y += (mouse.y - smooth.y) * LERP_FACTOR;

      el.style.setProperty("--x", `${smooth.x}px`);
      el.style.setProperty("--y", `${smooth.y}px`);

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchstart", handleTouchMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className="portal-stage hero" id="top">
        {!imagesLoaded && <div className="hero-skeleton" aria-hidden="true" />}

        <nav className="hero-nav">
          <a href="#top" className="hero-logo" aria-label="Home">
            {site.shortName}
          </a>
          <button
            type="button"
            className="hero-menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>

          {/* Replaced wholesale by SiteHeader in Phase 5, which moves the nav
              out of the hero (required by C1 — see styles/portal-seam.css). */}
          <div className={`hero-nav-menu ${menuOpen ? "hero-nav-menu--open" : ""}`}>
            {site.nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            {site.resumeUrl && (
              <a href={site.resumeUrl} onClick={() => setMenuOpen(false)}>
                Resume
              </a>
            )}
          </div>
        </nav>

        <div className={`hero-content ${imagesLoaded ? "hero-content--visible" : ""}`}>
          <div className="hero-name-bg" ref={nameRef} aria-hidden="true">
            {site.name.split(" ")[0].toUpperCase()}{" "}
            <span className="hero-name-bg-last">
              {site.name.split(" ").slice(1).join(" ").toUpperCase()}
            </span>
          </div>

          <div className="hero-portrait">
            <div
              className="hero-bg-img"
              style={{ backgroundImage: `url(${baseImage})` }}
            />
            <div
              ref={flameLayerRef}
              className="hero-reveal-img"
              style={{ backgroundImage: `url(${flameImage})` }}
            />
          </div>

          <div className="hero-copy">
            <AnimatedHeadline
              text={`Hi, I'm ${site.name.split(" ")[0]}`}
              as="h1"
              className="hero-greeting"
            />
            <AnimatedHeadline
              text={site.meta.description.replace(/^Product engineer\.\s*/, "")}
              as="h2"
              className="hero-subheading"
              staggerSeconds={0.03}
            />
            {site.resumeUrl ? (
              <CtaButton href={site.resumeUrl} className="hero-resume-btn">
                View Resume
              </CtaButton>
            ) : (
              <CtaButton href="#work" className="hero-resume-btn">
                View work
              </CtaButton>
            )}
          </div>
        </div>
    </section>
  );
}
