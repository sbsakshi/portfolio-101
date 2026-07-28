import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./FlameReveal.css";

interface FlameRevealProps {
  baseImage: string;
  flameImage: string;
  baseAlt: string;
  loaded: boolean;
  /** Fired by the real <img>, so nothing is downloaded twice. */
  onReady: () => void;
}

/** PNG path in, AVIF/WebP siblings out. Keeps the PNG as the fallback
    because both layers need alpha. 197 KB -> 12 KB for the base image. */
function sources(png: string) {
  const stem = png.replace(/\.png$/, "");
  return { avif: `${stem}.avif`, webp: `${stem}.webp`, png };
}

/* The signature effect: a cursor-following radial mask punches through the
   calm portrait to the burning one underneath.

   Three behaviours, because one does not fit every input:

     pointer:fine + motion ok   cursor lerp, as before but with a fluid
                                radius — the old fixed 220px reads as a
                                flashlight on a 1440px screen, not firelight
     pointer:coarse             NO touch tracking. The old build listened to
                                touchmove, which fights the user's scroll on
                                every drag. A slow lissajous drift instead.
     prefers-reduced-motion     no rAF at all. One large static glow.

   Two leaks fixed from the old implementation: the rAF ran for the life of
   the page even with the hero off-screen (concurrently with the portal's
   own permanent loop), and the media query was read once at mount so an OS
   toggle never took effect. */
export default function FlameReveal({
  baseImage,
  flameImage,
  baseAlt,
  loaded,
  onReady,
}: FlameRevealProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const flameRef = useRef<HTMLDivElement>(null);
  const base = sources(baseImage);
  const flame = sources(flameImage);

  useEffect(() => {
    const frame = frameRef.current;
    const flame = flameRef.current;
    if (!frame || !flame) return;

    const setXY = (x: number, y: number) => {
      flame.style.setProperty("--x", `${x}px`);
      flame.style.setProperty("--y", `${y}px`);
    };

    const centre = () => {
      const r = frame.getBoundingClientRect();
      setXY(r.width / 2, r.height * 0.45);
    };
    centre();

    const mm = gsap.matchMedia();

    // ── Real mouse: follow the cursor with a smoothed lerp.
    mm.add(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const r0 = frame.getBoundingClientRect();
        const mouse = { x: r0.width / 2, y: r0.height * 0.45 };
        const smooth = { ...mouse };
        let rafId = 0;
        let visible = true;

        const onMove = (e: MouseEvent) => {
          const r = frame.getBoundingClientRect();
          mouse.x = e.clientX - r.left;
          mouse.y = e.clientY - r.top;
        };

        const tick = () => {
          smooth.x += (mouse.x - smooth.x) * 0.1;
          smooth.y += (mouse.y - smooth.y) * 0.1;
          setXY(smooth.x, smooth.y);
          rafId = requestAnimationFrame(tick);
        };

        // Only burn frames while the hero is actually on screen.
        const io = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting === visible) return;
            visible = entry.isIntersecting;
            if (visible) {
              rafId = requestAnimationFrame(tick);
            } else {
              cancelAnimationFrame(rafId);
            }
          },
          { threshold: 0 }
        );
        io.observe(frame);

        window.addEventListener("mousemove", onMove, { passive: true });
        rafId = requestAnimationFrame(tick);

        return () => {
          window.removeEventListener("mousemove", onMove);
          cancelAnimationFrame(rafId);
          io.disconnect();
        };
      }
    );

    // ── Touch: drift on its own. Never listen to touchmove — it fights scroll.
    mm.add(
      "(pointer: coarse) and (prefers-reduced-motion: no-preference)",
      () => {
        const state = { t: 0 };
        const tween = gsap.to(state, {
          t: Math.PI * 2,
          duration: 14,
          repeat: -1,
          ease: "none",
          onUpdate: () => {
            const r = frame.getBoundingClientRect();
            // Lissajous: 1:2 ratio never retraces the same path.
            setXY(
              r.width * (0.5 + 0.26 * Math.sin(state.t)),
              r.height * (0.45 + 0.16 * Math.sin(state.t * 2))
            );
          },
        });
        return () => tween.kill();
      }
    );

    // ── Reduced motion: static, larger, softer. Still reads as firelight.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      flame.style.setProperty("--flame-radius", "min(60vw, 420px)");
      flame.style.setProperty("--flame-feather", "70%");
      centre();
      return () => {
        flame.style.removeProperty("--flame-radius");
        flame.style.removeProperty("--flame-feather");
      };
    });

    const onResize = () => centre();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      mm.revert();
    };
  }, []);

  return (
    <div className={`flame ${loaded ? "is-loaded" : ""}`} ref={frameRef}>
      {/* Real <img>, not a CSS background. The old build used
          background-image, which cannot take fetchpriority, decoding, or
          <picture>. It also needed scaleX(1.7) to fill the column —
          object-fit does that without distorting the portrait. */}
      <picture className="flame__layer flame__base">
        <source srcSet={base.avif} type="image/avif" />
        <source srcSet={base.webp} type="image/webp" />
        <img
          className="flame__img"
          src={base.png}
          alt={baseAlt}
          width={1200}
          height={1600}
          decoding="async"
          fetchPriority="high"
          onLoad={onReady}
          onError={onReady}
        />
      </picture>

      <div className="flame__layer flame__reveal" ref={flameRef}>
        <picture>
          <source srcSet={flame.avif} type="image/avif" />
          <source srcSet={flame.webp} type="image/webp" />
          <img
            className="flame__img"
            src={flame.png}
            alt=""
            aria-hidden="true"
            width={1200}
            height={1600}
            decoding="async"
          />
        </picture>
      </div>
    </div>
  );
}
