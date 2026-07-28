import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { readPalette } from "../lib/pixelGrid";
import "./PortalTransition.css";

gsap.registerPlugin(ScrollTrigger);

interface PortalTransitionProps {
  from: RefObject<HTMLElement>;
  to: RefObject<HTMLElement>;
  cell?: number;
}

/* Palette is read from --violet-100..800 at mount rather than hardcoded,
   so the canvas and the page cannot drift out of the same design system.
   See lib/pixelGrid.ts; tokens.css is the source of truth. */
const BLOOM_RGB = { r: 244, g: 232, b: 255 };
const CONSUME_END = 0.42;
const SUBMERGED_END = 0.58;
const BAND = 0.28;

function hexToRgb(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function buildColorLut(palette: string[]): string[][] {
  const bases = palette.map(hexToRgb);
  const lut: string[][] = [];
  for (let p = 0; p < 8; p++) {
    const base = bases[p];
    const row: string[] = [];
    for (let b = 0; b < 8; b++) {
      const bloom = b / 7;
      const r = Math.round(base.r + (BLOOM_RGB.r - base.r) * bloom);
      const g = Math.round(base.g + (BLOOM_RGB.g - base.g) * bloom);
      const bl = Math.round(base.b + (BLOOM_RGB.b - base.b) * bloom);
      row.push(`rgb(${r},${g},${bl})`);
    }
    lut.push(row);
  }
  return lut;
}

function noise(x: number, y: number, t: number, s: number) {
  const n =
    Math.sin(x * 0.34 + t * 1.7) * Math.cos(y * 0.27 - t * 1.15) +
    Math.sin((x + y) * 0.21 + t * 0.8) * 0.7 +
    Math.sin(x * 0.11 - y * 0.18 + t * 2.4) * 0.5;
  return n / 4.4 + 0.5 + s * 0.14;
}

function clamp(v: number, lo: number, hi: number) {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(l: number) {
  return l * l * (3 - 2 * l);
}

interface Grid {
  cols: number;
  rows: number;
  cellSize: number;
  d: Float32Array;
  thr: Float32Array;
  seed: Float32Array;
  x: Float32Array;
  y: Float32Array;
  ix: Float32Array;
  iy: Float32Array;
  flicker: Float32Array;
}

function buildGrid(cellSize: number): Grid {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const cols = Math.ceil(vw / cellSize);
  const rows = Math.ceil(vh / cellSize);
  const n = cols * rows;
  const d = new Float32Array(n);
  const thr = new Float32Array(n);
  const seed = new Float32Array(n);
  const x = new Float32Array(n);
  const y = new Float32Array(n);
  const ix = new Float32Array(n);
  const iy = new Float32Array(n);
  const flicker = new Float32Array(n);

  const cx = vw / 2;
  const cy = vh / 2;
  const maxDist = Math.hypot(cx, cy);

  for (let ry = 0; ry < rows; ry++) {
    for (let rx = 0; rx < cols; rx++) {
      const i = ry * cols + rx;
      const px = rx * cellSize + cellSize / 2;
      const py = ry * cellSize + cellSize / 2;
      x[i] = px;
      y[i] = py;
      ix[i] = rx;
      iy[i] = ry;
      const dist = Math.hypot(px - cx, py - cy) / maxDist;
      d[i] = dist;
      thr[i] = Math.min(0.999, dist * 0.58 + Math.random() * 0.42);
      seed[i] = Math.random();
    }
  }

  return { cols, rows, cellSize, d, thr, seed, x, y, ix, iy, flicker };
}

export default function PortalTransition({ from, to, cell = 24 }: PortalTransitionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fromEl = from.current;
    const toEl = to.current;
    const canvas = canvasRef.current;
    if (!fromEl || !toEl || !canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      toEl.style.opacity = "0";
      const st = ScrollTrigger.create({
        trigger: toEl,
        start: "top 85%",
        end: "top 40%",
        scrub: true,
        onUpdate: (self) => {
          toEl.style.opacity = String(self.progress);
        },
      });
      return () => {
        st.kill();
        toEl.style.opacity = "";
      };
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const lut = buildColorLut(readPalette());
    let grid = buildGrid(window.innerWidth < 768 ? Math.max(cell, 36) : cell);
    let time = 0;
    let lastTs = performance.now();
    let rafId = 0;
    let resizeTimer: ReturnType<typeof setTimeout>;

    const progressRef = { current: 0 };
    let heroVisible = true;
    let overlayActive = false;

    fromEl.style.opacity = "1";
    fromEl.style.pointerEvents = "auto";
    fromEl.style.willChange = "transform, filter, opacity";
    toEl.style.opacity = "0";
    toEl.style.pointerEvents = "none";
    toEl.style.willChange = "transform, filter, opacity";

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      canvas!.width = vw * dpr;
      canvas!.height = vh * dpr;
      canvas!.style.width = `${vw}px`;
      canvas!.style.height = `${vh}px`;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      grid = buildGrid(vw < 768 ? Math.max(cell, 36) : cell);
    }
    resizeCanvas();

    function handleResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resizeCanvas, 150);
    }
    window.addEventListener("resize", handleResize, { passive: true });

    const st = ScrollTrigger.create({
      trigger: fromEl,
      start: "bottom bottom",
      end: "+=140%",
      pin: true,
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    function applyWarp(el: HTMLElement, k: number, t: number) {
      if (k <= 0.001) {
        el.style.transform = "";
        el.style.filter = "";
        return;
      }
      const rot = Math.sin(t * 7) * 0.5 * k;
      el.style.transform = `scale(${1 + 0.13 * k}) rotate(${rot}deg)`;
      el.style.filter = `blur(${3.5 * k}px) saturate(${1 + 1.4 * k}) hue-rotate(${-30 * k}deg) brightness(${1 - 0.25 * k})`;
    }

    function draw() {
      const now = performance.now();
      const dt = (now - lastTs) / 1000;
      lastTs = now;
      time += dt;

      const p = progressRef.current;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      ctx!.clearRect(0, 0, vw, vh);

      // structural fixed-overlay handoff for `to`, avoids layout jump at pin edges
      const shouldOverlay = p > 0 && p < 1;
      if (shouldOverlay !== overlayActive) {
        overlayActive = shouldOverlay;
        toEl!.style.position = overlayActive ? "fixed" : "";
        toEl!.style.inset = overlayActive ? "0" : "";
        toEl!.style.zIndex = overlayActive ? "9997" : "";
      }

      // visibility swap happens mid-submersion, while the screen is fully covered
      const showHero = p < 0.5;
      if (showHero !== heroVisible) {
        heroVisible = showHero;
        fromEl!.style.opacity = heroVisible ? "1" : "0";
        fromEl!.style.pointerEvents = heroVisible ? "auto" : "none";
        toEl!.style.opacity = heroVisible ? "0" : "1";
        toEl!.style.pointerEvents = heroVisible ? "none" : "auto";
      }

      // camera warp
      if (p < CONSUME_END) {
        const k = smoothstep(clamp(p / CONSUME_END, 0, 1));
        applyWarp(fromEl!, k, time);
      } else {
        applyWarp(fromEl!, 0, time);
      }
      if (p > SUBMERGED_END) {
        const local = clamp((p - SUBMERGED_END) / (1 - SUBMERGED_END), 0, 1);
        const k = smoothstep(1 - local);
        applyWarp(toEl!, k, time);
      } else {
        applyWarp(toEl!, 0, time);
      }

      // bloom ramps through submersion, holds through emerge
      let bloom = 0;
      if (p >= CONSUME_END && p < SUBMERGED_END) {
        const local = (p - CONSUME_END) / (SUBMERGED_END - CONSUME_END);
        bloom = local * local;
      } else if (p >= SUBMERGED_END) {
        bloom = 1;
      }

      const { cols, rows, cellSize, d, thr, seed, x, y, ix, iy, flicker } = grid;
      const n = cols * rows;

      let phaseProgress = 0;
      let inScrub = false;
      let consuming = false;
      if (p < CONSUME_END) {
        phaseProgress = p / CONSUME_END;
        inScrub = true;
        consuming = true;
      } else if (p >= SUBMERGED_END) {
        phaseProgress = (p - SUBMERGED_END) / (1 - SUBMERGED_END);
        inScrub = true;
        consuming = false;
      }

      const submerged = p >= CONSUME_END && p < SUBMERGED_END;

      if (!inScrub && !submerged) {
        return;
      }

      const P = phaseProgress * (1 + BAND);

      for (let i = 0; i < n; i++) {
        let alpha: number;
        if (submerged) {
          alpha = 1;
        } else {
          const l = clamp((P - thr[i]) / BAND, 0, 1);
          const e = smoothstep(l);
          alpha = consuming ? e : 1 - e;
        }
        if (alpha <= 0.001) continue;

        if (Math.random() < 0.003) flicker[i] = 1;
        else flicker[i] *= 0.85;

        const nv = noise(ix[i], iy[i], time, seed[i]);
        let paletteFloat = clamp(nv, 0, 1) * 7 + flicker[i] * 0.45 * 7;
        paletteFloat = clamp(paletteFloat, 0, 7);
        const paletteIndex = Math.round(paletteFloat);

        const bloomFactor = clamp(bloom * (1 - d[i] * 0.75), 0, 1);
        const bloomIndex = Math.round(bloomFactor * 7);

        ctx!.fillStyle = lut[paletteIndex][bloomIndex];

        const size = alpha > 0.97 ? cellSize + 1 : cellSize * alpha;
        if (size <= 0) continue;
        ctx!.fillRect(x[i] - size / 2, y[i] - size / 2, size, size);
      }
    }

    /* The loop used to start at mount and run at 60fps for the life of the
       page, even at p === 0 with the canvas fully transparent — and it did
       so concurrently with the hero's flame rAF. It now runs only while
       the trigger is actually active.

       One final frame is drawn on stop so the canvas is left cleared
       rather than frozen mid-dissolve. */
    let running = false;

    function loop() {
      draw();
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (running) return;
      running = true;
      lastTs = performance.now();
      rafId = requestAnimationFrame(loop);
    }

    function stop() {
      if (!running) return;
      running = false;
      cancelAnimationFrame(rafId);
      draw();
    }

    st.scroll(); // sync progressRef before deciding whether to run
    if (st.isActive) start();

    const gate = ScrollTrigger.create({
      trigger: fromEl,
      start: "bottom bottom",
      end: "+=140%",
      onToggle: (self) => (self.isActive ? start() : stop()),
    });

    return () => {
      gate.kill();
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", handleResize);
      st.kill();
      fromEl.style.transform = "";
      fromEl.style.filter = "";
      fromEl.style.opacity = "";
      fromEl.style.pointerEvents = "";
      fromEl.style.willChange = "";
      toEl.style.transform = "";
      toEl.style.filter = "";
      toEl.style.opacity = "";
      toEl.style.pointerEvents = "";
      toEl.style.willChange = "";
      toEl.style.position = "";
      toEl.style.inset = "";
      toEl.style.zIndex = "";
    };
  }, [from, to, cell]);

  return <canvas ref={canvasRef} className="portal-transition-canvas" aria-hidden="true" />;
}
