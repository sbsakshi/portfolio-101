import type { AboutContent } from "./types";

/* Prose is Sakshi's own, lightly trimmed for pace. It is a much sharper
   position than the generic "full stack developer" framing: the claim is
   design-as-applied-psychology, backed by an engineering résumé. That
   combination is the actual differentiator, so it leads.

   The spec sheet stays a spec sheet — facts and one admitted limit.
   WEAK AT is load-bearing: a stated limit is the fastest way to not read
   as generated, and almost nobody ships one. */

export const about: AboutContent = {
  spec: [
    { key: "Based", value: "Chennai, India" },
    { key: "Studying", value: "B.Tech CSE, VIT Chennai — 2027" },
    { key: "Doing", value: "Full stack. Schema through deployment." },
    {
      key: "Works with",
      value: "Python · TypeScript · FastAPI · PostgreSQL · Next.js",
    },
    {
      key: "Good at",
      value: "Owning a feature end to end without a handoff",
    },
    // ⚠ Still mine, not yours. Replace with something true and slightly
    // costly to admit. "I'd rather spend a week thinking than a month
    // rebuilding" is honest but flattering — a real limit costs you
    // something.
    {
      key: "Weak at",
      value: "Estimating. Ask me for a date, add 40%.",
    },
  ],
  paragraphs: [
    "I care about the space where human psychology meets interface — the half-second where someone either trusts what they're looking at or bounces without knowing why.",
    "My work sits at that intersection: understanding why people behave the way they do — attention, friction, trust, cognitive load — and translating that into interfaces that don't just look good but feel inevitable. I'm not interested in decoration. I'm interested in the underlying logic of why a layout works, why a colour choice builds confidence, why one extra click loses a third of your users.",
    "I think of design as applied psychology with a visual layer. Every UI decision is a bet on how a mind will react to it, and I'd rather make that bet deliberately than guess.",
  ],
  portrait: {
    src: "/images/base.png",
    alt: "Sakshi Bansal",
  },
};
