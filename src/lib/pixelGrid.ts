/* The portal's visual language, extracted so the preloader can echo it
   without re-running the full transition. Same palette, same cell size,
   same pixelated rendering — so the first thing a visitor sees is already
   the motif the site is built on.

   Palette is read from the CSS custom properties at runtime, so the canvas
   and the page can never drift out of the same design system. Falls back
   to the literals if the sheet has not parsed yet. */

const FALLBACK_PALETTE = [
  "#150520",
  "#25093a",
  "#380f56",
  "#4d1a76",
  "#65289b",
  "#8340c2",
  "#a967e2",
  "#d7a8ff",
];

export function readPalette(): string[] {
  if (typeof window === "undefined") return FALLBACK_PALETTE;
  const cs = getComputedStyle(document.documentElement);
  const read = (i: number) =>
    cs.getPropertyValue(`--violet-${i}00`).trim() || FALLBACK_PALETTE[i - 1];
  const out = [1, 2, 3, 4, 5, 6, 7, 8].map(read);
  return out.every(Boolean) ? out : FALLBACK_PALETTE;
}

export function readCellSize(): number {
  if (typeof window === "undefined") return 24;
  const cs = getComputedStyle(document.documentElement);
  const key = window.innerWidth < 768 ? "--portal-cell-mobile" : "--portal-cell";
  const raw = parseFloat(cs.getPropertyValue(key));
  return Number.isFinite(raw) && raw > 0 ? raw : window.innerWidth < 768 ? 36 : 24;
}

export interface Grid {
  cols: number;
  rows: number;
  count: number;
  cell: number;
  /** Per-cell reveal threshold, radial from centre plus jitter. */
  thr: Float32Array;
  x: Float32Array;
  y: Float32Array;
  seed: Float32Array;
}

/** Allocation-free per frame: everything is precomputed into typed arrays. */
export function buildGrid(w: number, h: number, cell: number): Grid {
  const cols = Math.ceil(w / cell) + 1;
  const rows = Math.ceil(h / cell) + 1;
  const count = cols * rows;

  const thr = new Float32Array(count);
  const x = new Float32Array(count);
  const y = new Float32Array(count);
  const seed = new Float32Array(count);

  const cx = w / 2;
  const cy = h / 2;
  const maxD = Math.hypot(cx, cy) || 1;

  for (let iy = 0; iy < rows; iy++) {
    for (let ix = 0; ix < cols; ix++) {
      const i = iy * cols + ix;
      const px = ix * cell;
      const py = iy * cell;
      x[i] = px;
      y[i] = py;
      seed[i] = Math.random();
      const d = Math.hypot(px + cell / 2 - cx, py + cell / 2 - cy) / maxD;
      thr[i] = Math.min(0.999, d * 0.58 + Math.random() * 0.42);
    }
  }

  return { cols, rows, count, cell, thr, x, y, seed };
}
