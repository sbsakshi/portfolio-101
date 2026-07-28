import { useEffect, useRef, useState } from "react";
import type { Ref } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import AnimatedHeadline from "./AnimatedHeadline";
import CtaButton from "./CtaButton";
import { mergeRefs } from "../lib/mergeRefs";
import "./HeroSpotlight.css";

interface HeroSpotlightProps {
  baseImage: string;
  flameImage: string;
  containerRef?: Ref<HTMLDivElement>;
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

export default function HeroSpotlight({ baseImage, flameImage, containerRef }: HeroSpotlightProps) {
  const flameLayerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });
  const nameY = useTransform(scrollYProgress, [0, 1], ["45%", "0%"]);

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
    <div className="hero-scroll-wrapper" ref={mergeRefs(wrapperRef, containerRef)}>
      <section className="hero" id="top">
        {!imagesLoaded && <div className="hero-skeleton" aria-hidden="true" />}

        <nav className="hero-nav">
          <a href="#top" className="hero-logo" aria-label="Home">
            SB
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

          <div className={`hero-nav-menu ${menuOpen ? "hero-nav-menu--open" : ""}`}>
            <a href="#top" onClick={() => setMenuOpen(false)}>
              Home
            </a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>
              Projects
            </a>
            <a href="/resume.pdf" onClick={() => setMenuOpen(false)}>
              Resume
            </a>
          </div>
        </nav>

        <div className={`hero-content ${imagesLoaded ? "hero-content--visible" : ""}`}>
          <motion.div className="hero-name-bg" style={{ y: nameY }} aria-hidden="true">
            SAKSHI <span className="hero-name-bg-last">BANSAL</span>
          </motion.div>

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
              text="Hi,I'm Sakshi"
              as="h1"
              className="hero-greeting"
            />
            <AnimatedHeadline
              text="I build products people actually use, from the pixels to the plumbing."
              as="h2"
              className="hero-subheading"
              staggerSeconds={0.03}
            />
            <CtaButton href="/resume.pdf" className="hero-resume-btn">
              View Resume
            </CtaButton>
          </div>
        </div>
      </section>
    </div>
  );
}
