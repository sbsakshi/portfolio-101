import type { TrackEntry, StackGroup } from "./types";

/* Not rendered yet — see the question in my message. The shapes were typed
   as optional in Phase 3 precisely so switching them on later would be a
   data change, not a refactor. This is that data.

   ⚠ CONFIRM: Superstable dates are "TBD" on your resume. Fill them in or
   the entry gets dropped.

   The `learned` line is what makes this a changelog rather than a résumé
   dump — and it's the thing a reader remembers. I've left them blank
   rather than inventing lessons you didn't describe. */

export const track: readonly TrackEntry[] = [
  {
    date: "2025.02",
    event:
      "Frontend Developer Intern, SilicoScientia — real-time dashboards, 35% faster loads via memoization, lazy loading and code splitting.",
    learned: "",
  },
  {
    date: "2025.??",
    event:
      "SDE, Superstable — owned the admin dashboard end to end. Cut total code ~30% with no loss of functionality, and removed 3–5 clicks per page on high-frequency workflows.",
    learned: "",
  },
  {
    date: "2023.10",
    event:
      "Chairperson & Developer, CloudOps Club VIT — led a 30+ member team building web platforms, workshops and hackathons.",
    learned: "",
  },
];

export const stack: readonly StackGroup[] = [
  {
    label: "daily",
    items: ["Python", "TypeScript", "FastAPI", "PostgreSQL", "Next.js"],
  },
  {
    label: "comfortable",
    items: ["React Native", "Supabase", "Tailwind", "TanStack Query", "Playwright"],
  },
  {
    label: "learning",
    items: ["LangGraph", "PostGIS"],
  },
  // ⚠ This row is empty and it is the most valuable one. "Tried, not sold"
  // is an opinion, and opinions are what stop a stack list reading as a
  // logo wall. Name one thing you used and wouldn't reach for again.
  {
    label: "tried-not-sold",
    items: [],
  },
];
