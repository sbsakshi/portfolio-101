import type { AboutContent } from "./types";

/* A spec sheet, not a bio. No "passionate developer with a love for clean
   code" — facts, and one admitted limit.

   ⚠ WEAK AT is still mine, not yours. It is the load-bearing row: a stated
   limit is the fastest way to not sound generated, and almost nobody does
   it. Replace it with something true and slightly costly to admit. Good:
   "estimating", "I over-abstract early", "writing before I've built one".
   Useless: "I care too much", "perfectionism". */

export const about: AboutContent = {
  spec: [
    { key: "Based", value: "Chennai, India" },
    { key: "Studying", value: "B.Tech CSE, VIT Chennai — 2027" },
    {
      key: "Doing",
      value: "Full stack. Schema through deployment.",
    },
    {
      key: "Works with",
      value: "Python · TypeScript · FastAPI · PostgreSQL · Next.js",
    },
    {
      key: "Good at",
      value: "Owning a feature end to end without a handoff",
    },
    {
      key: "Weak at",
      value: "Estimating. Ask me for a date, add 40%.",
    },
  ],
  paragraphs: [
    "I build the whole thing — the Postgres schema and the access rules underneath, the API and the jobs in the middle, and the interface people actually touch. Most of my work starts with someone describing a problem badly and ends as something they use without thinking about it.",
    "The part I care about is the gap between a prototype that demos well and a system that survives real use. That usually comes down to unglamorous decisions: what the database will refuse to do, what happens when nobody replies, and which failures are allowed to be silent.",
  ],
  portrait: {
    src: "/images/base.png",
    alt: "Sakshi Bansal",
  },
};
