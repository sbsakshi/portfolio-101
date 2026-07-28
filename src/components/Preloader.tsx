import { useEffect, useRef, useState } from "react";
import { buildGrid, readCellSize, readPalette } from "../lib/pixelGrid";
import { useReducedMotion } from "../lib/useReducedMotion";
import "./Preloader.css";

interface PreloaderProps {
  /** Images that must decode before the page is worth showing. */
  images: readonly string[];
}

/* No percentage counter — every second portfolio has one and it is almost
   always fake. This tracks real decode() calls and exits with the same
   pixel grid and palette the portal uses, so the first thing a visitor
   sees is already the site's visual language.

   Two hard safety rules:
     - a 4s timeout dismisses it regardless, so a stalled or failed image
       can never trap the page behind an overlay
     - under prefers-reduced-motion it renders nothing at all */
export default function Preloader({ images }: PreloaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);
  const reduced = useReducedMotion();

  // Wait for real decodes, with a hard ceiling.
  useEffect(() => {
    if (reduced) {
      setDone(true);
      setGone(true);
      return;
    }

    let cancelled = false;

    const load = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve(); // a 404 must not hang the page
        img.src = src;
      });

    const timeout = new Promise<void>((resolve) => setTimeout(resolve, 4000));

    Promise.race([Promise.all(images.map(load)).then(() => undefined), timeout]).then(
      () => {
        if (!cancelled) setDone(true);
      }
    );

    return () => {
      cancelled = true;
    };
  }, [images, reduced]);

  // Pixel-dissolve exit, sharing lib/pixelGrid with PortalTransition.
  useEffect(() => {
    if (!done || reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      setGone(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    const cell = readCellSize();
    const palette = readPalette();
    const grid = buildGrid(w, h, cell);

    const DURATION = 900;
    const start = performance.now();
    let rafId = 0;

    const frame = (now: number) => {
      const p = Math.min((now - start) / DURATION, 1);
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < grid.count; i++) {
        // Cells retreat as p rises; each leaves at its own threshold.
        if (p > grid.thr[i]) continue;
        const shade = Math.floor(grid.seed[i] * palette.length);
        ctx.fillStyle = palette[shade];
        ctx.fillRect(grid.x[i], grid.y[i], cell + 1, cell + 1);
      }

      if (p < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        setGone(true);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [done, reduced]);

  // Lock scroll only while actually covering the page.
  useEffect(() => {
    if (gone) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [gone]);

  if (reduced || gone) return null;

  return (
    <div className="preloader" aria-hidden="true">
      <canvas className="preloader__canvas" ref={canvasRef} />
      {!done && (
        <span className="preloader__mark label">Loading</span>
      )}
    </div>
  );
}
