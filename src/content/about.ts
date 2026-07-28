import type { AboutContent } from "./types";

/* ⚠ PLACEHOLDER — REPLACE. I don't know these answers about you.

   This is a spec sheet, not a bio. No "passionate developer with a love
   for clean code". Facts and one admitted limit.

   WEAK AT is the load-bearing row. A stated limit is the fastest way to
   not sound generated, and almost nobody does it. Keep it specific and
   slightly costly to admit — "estimating" works, "I care too much" does
   not.

   WORKS WITH carries the tool signal in one line. There is deliberately
   no separate skills section: percentage bars and logo walls are the
   single clearest amateur tell on a portfolio. */

export const about: AboutContent = {
  spec: [
    { key: "Based", value: "Bengaluru, IST" },
    { key: "Doing", value: "Product engineering, frontend-heavy" },
    {
      key: "Works with",
      value: "TypeScript · React · Node · Postgres · GSAP",
    },
    {
      key: "Good at",
      value: "Getting from nothing to a working thing fast",
    },
    {
      key: "Weak at",
      value: "Estimating. Ask me for a date, add 40%.",
    },
  ],
  paragraphs: [
    "I build the whole thing — the interface people touch and the systems behind it. Most of my work starts as someone describing a problem badly, and ends as something they use every day without thinking about it.",
    "I care most about the part between a prototype that demos well and a product that survives contact with real users. That gap is where most projects quietly die.",
  ],
  portrait: {
    src: "/images/base.png",
    alt: "Sakshi Bansal",
  },
};
