import type { TrackEntry, StackGroup } from "./types";

/* ⚠ CONFIRM: the Superstable start date. Your resume says "DATES TBD" and
   you've said you're there now, so it's marked current and sorts to the
   top — but the month below is a guess. Fix it.

   The `learned` line is what makes this a changelog rather than a résumé
   paste, and it's the thing a reader remembers. I've left them blank
   rather than inventing lessons you didn't describe — fill them in, one
   sentence each, and this becomes the second-best section on the site. */

export const track: readonly TrackEntry[] = [
  {
    date: "2025.08",
    current: true,
    event:
      "SDE, Superstable — owning the admin dashboard end to end: frontend architecture, UX and delivery. Cut total code ~30% with no loss of functionality, and removed 3–5 clicks per page on high-frequency workflows.",
    learned: "",
  },
  {
    date: "2025.02",
    event:
      "Frontend Developer Intern, SilicoScientia — real-time dashboards wired to backend APIs and analytics pipelines. 35% faster loads via memoization, lazy loading and code splitting.",
    learned: "",
  },
  {
    date: "2023.10",
    current: true,
    event:
      "Chairperson & Developer, CloudOps Club VIT — leading a 30+ member team building web platforms, workshops and hackathons.",
    learned: "",
  },
];

export const stack: readonly StackGroup[] = [
  {
    label: "daily",
    items: ["Python", "TypeScript", "FastAPI", "PostgreSQL", "Next.js", "React"],
  },
  {
    label: "comfortable",
    items: [
      "React Native",
      "Supabase",
      "Tailwind",
      "TanStack Query",
      "Playwright",
      "Procrastinate",
    ],
  },
  {
    label: "learning",
    items: ["LangGraph", "PostGIS"],
  },
  // ⚠ Still empty, and it is the most valuable row on the page. "Tried,
  // not sold" is an opinion; the other three are inventory. Name one
  // thing you used and wouldn't reach for again — that single line does
  // more for your credibility than the other eighteen chips combined.
  {
    label: "tried-not-sold",
    items: [],
  },
];
